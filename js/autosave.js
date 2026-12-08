// Both skins use the same database. Keys sort by match start, tab nonce and checkpoint time:
// a background tab finishing a write cannot displace a newer match.
window.singlePlayerAutosave = (() => {
  const databaseName = 'age-of-epochs-autosaves';
  const storeName = 'checkpoints';
  const button = byId('continue-autosave-btn');
  let db, opening, latestKey, session, restoring = false;
  let channel;
  try { channel = new BroadcastChannel(databaseName); } catch (_) {}

  function database(){
    if (!opening) {
      opening = new Promise((resolve, reject) => {
        const request = indexedDB.open(databaseName, 1);
        request.onupgradeneeded = () => request.result.createObjectStore(storeName);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          db = request.result;
          db.onversionchange = () => { db.close(); db = null; opening = null; };
          resolve(db);
        };
      }).catch(error => { opening = null; throw error; });
    }
    return opening;
  }

  function atMainMenu(){
    return !gameStarted && !netRole && menuPanelIsMain() && (!window.menuMode || window.menuMode === 'prestart');
  }

  function updateButton(){
    const savedAt = latestKey?.[2];
    button.style.display = typeof savedAt === 'number' && atMainMenu() ? '' : 'none';
    button.disabled = restoring;
    if (typeof savedAt === 'number') byId('autosave-time').textContent = new Date(savedAt).toLocaleString('zh-CN', { dateStyle: 'short', timeStyle: 'short' });
    scheduleMenuRescale();
  }

  // Trim in a transaction with the key scan, including redundant writes by two tabs navigating at once.
  async function refresh(){
    try {
      const storage = await database();
      const store = storage.transaction(storeName, 'readwrite').objectStore(storeName);
      const read = store.getAllKeys();
      read.onsuccess = () => {
        const keys = read.result;
        latestKey = keys[keys.length - 1];
        if (keys.length > 2) store.delete(IDBKeyRange.upperBound(keys[keys.length - 2], true));
        updateButton();
      };
    } catch (_) { latestKey = null; updateButton(); }
  }

  function newSession(){
    return { start: Math.max(Date.now(), (latestKey?.[0] || 0) + 1), nonce: mpRandomId(), tick: -1, committed: null };
  }

  function failed(active){
    if (active !== session) return;
    active.tick = -1;
    if (!active.warned) showMsg('浏览器自动存档失败，请在菜单中手动保存');
    active.warned = true;
  }

  function persist(active, key, snapshot){
    // On pagehide the browser may never deliver another IDB read callback. Queue the write
    // and commit synchronously against the already-open connection before navigation.
    const save = storage => {
      const tx = storage.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const keep = snapshot === null ? key : (active.committed || latestKey);
      if (keep && indexedDB.cmp(keep, key) <= 0) store.delete(IDBKeyRange.upperBound(keep, true));
      for (const obsolete of active.replaceKeys || []) store.delete(obsolete);
      store.put(snapshot, key);
      tx.oncomplete = () => {
        active.committed = key;
        active.replaceKeys = null;
        active.warned = false;
        channel?.postMessage(null);
        refresh();
      };
      tx.onabort = () => failed(active);
      tx.commit?.();
    };
    if (db) save(db);
    else database().then(save).catch(() => failed(active));
  }

  function checkpoint(){
    const active = session;
    if (!active || !gameStarted || netRole) return;
    if (gameOver) { finish(); return; }
    if (active.tick === tick && active.seq === localCmdSeq) return;
    if (latestKey && indexedDB.cmp([active.start, active.nonce], latestKey.slice(0, 2)) < 0) return;
    active.tick = tick;
    active.seq = localCmdSeq;
    // The tiebreaker keeps two checkpoints ordered even on the same millisecond.
    active.savedAt = Math.max(Date.now(), (active.savedAt || 0) + 1);
    try {
      const snapshot = JSON.stringify(serializeGame());
      persist(active, [active.start, active.nonce, active.savedAt], snapshot);
    } catch (_) { failed(active); }
  }

  function begin(multiplayer = false){
    session = null;
    if (!gameStarted || gameOver || netRole || multiplayer || window.__editorMode) return;
    const active = session = newSession();
    // Scenario starts populate their entities and instructions immediately after startGame.
    queueMicrotask(() => { if (session === active) checkpoint(); });
  }

  function finish(){
    const active = session;
    if (!active || netRole) return;
    try {
      // A completion marker sorts after every numeric checkpoint in this match and before any newer match.
      persist(active, [active.start, active.nonce, 'finished'], null);
    } catch (_) { failed(active); }
    session = null;
  }

  async function resume(){
    if (!atMainMenu() || restoring) return;
    restoring = true;
    updateButton();
    try {
      const storage = await database();
      const candidates = await new Promise((resolve, reject) => {
        const tx = storage.transaction(storeName);
        const cursor = tx.objectStore(storeName).openCursor(null, 'prev');
        const records = [];
        cursor.onsuccess = () => {
          const entry = cursor.result;
          if (!entry || entry.key[2] === 'finished') return;
          records.push({ key: entry.key, save: entry.value });
          if (records.length < 2) entry.continue();
        };
        tx.oncomplete = () => resolve(records);
        tx.onabort = () => reject(tx.error);
      });
      if (!atMainMenu()) return;
      if (candidates.length) latestKey = candidates[0].key;
      for (const [i, record] of candidates.entries()) {
        let save;
        try { save = JSON.parse(record.save); } catch (_) { continue; }
        if (!save?.gameStarted || save.gameOver || save.wasMultiplayerGame || !applySavedGame(save, {fromAutosave: true})) continue;
        session = newSession();
        // Claim the resumed world immediately. Replace the old head atomically, retaining
        // its predecessor (the known-good source itself when recovering from a corrupt head).
        session.committed = candidates[1]?.key || record.key;
        session.replaceKeys = candidates.length > 1 ? [candidates[0].key] : [];
        checkpoint();
        if (i > 0) showMsg('已从上一份自动存档恢复');
        return;
      }
      showMsg('没有可恢复的自动存档，可选择手动存档');
    } catch (_) { showMsg('读取自动存档失败，请重试'); }
    finally { restoring = false; refresh(); }
  }

  button.onclick = resume;
  if (channel) channel.onmessage = refresh;
  setInterval(() => { if (!document.hidden) checkpoint(); }, 30000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) checkpoint();
    else if (!gameStarted) refresh();
  });
  window.addEventListener('pagehide', checkpoint);
  refresh();
  if (gameStarted) begin(); // ?autostart may already have started the first game during bootstrap
  return { begin, finish, checkpoint, updateButton };
})();
