// Shared page markup for BOTH index.html (mobile skin) and classic.html.

// ---- Tiny DOM helpers (page-shell loads first, so every file can use them) ----
// THE show/hide idiom: null-safe, '' restores the stylesheet's display.
function byId(id){ return document.getElementById(id); }
function multiplayerEnabled(){ return window.AOE_SITE_CONFIG?.multiplayerEnabled === true; }
// PeerJS probes WebRTC as soon as it loads. Only an enabled game needs these scripts before net.js starts.
if (multiplayerEnabled()) {
  document.write('<script src="vendor/peerjs.min.js"></script><script src="vendor/qrcode.js"></script>');
}
function show(idOrEl, visible, mode){
  let el = typeof idOrEl === 'string' ? byId(idOrEl) : idOrEl;
  if (el) el.style.display = visible ? (mode || '') : 'none';
}
// The two pages used to be near-identical 292-line copies and had already
// drifted; now each is a thin shell that sets window.UI_VARIANT and loads
// this file, which injects the one true copy of the HUD/menus/overlays.
// Runs synchronously from a plain <script> at the top of <body>, so every
// element exists before any game script (core.js … init.js) queries it.
//
// The only variant difference left is the UI-switch link text (points at
// the OTHER skin) — the button strip, including the idle-villager button
// next to the bell, is identical in both skins.
// ---- Sprite-sheet cell registry: THE one place an icon gets a cell. ----
// sprites.png is a uniform 8x8 grid; every `.icon-<key>` rule is GENERATED
// from this table at boot and injected as a <style> shared by both skins.
// The background-position lists used to be hand-maintained in styles.css
// AND classic-style.css, plus more copies for the mini/tooltip variants —
// adding one unit meant four coordinated CSS edits. Now: draw into a spare
// cell, rename it here, done. (js/ui.js derives SPRITE_ICON_KEYS from this.)
window.SPRITE_CELLS = {
  // Sheet is grouped BY TYPE, with age progressions placed on adjacent cells
  // (e.g. militia→feudal→castle, TC wood→stone→castle, tower PTOWER→WT-feudal
  // →WT-castle, age crests dark→feudal→castle) so upgrades read left-to-right.
  // Icons are content-centered in their cells (see tools/resheet-sprites.py,
  // the one-shot that produced this layout). Age-variant buildings/units have
  // NO bare icon-<btype> cell — always age-suffixed, resolved via iconKey().
  // ---- rows 0-1: units. Row 0 infantry/archer lines (age variants adjacent).
  villager:[0,0], militia:[1,0], 'militia-feudal':[2,0], 'militia-castle':[3,0],
  spearman:[4,0], 'spearman-castle':[5,0], archer:[6,0], 'archer-castle':[7,0],
  // Row 1: cavalry / siege / trade / gaia.
  scout:[0,1], 'scout-castle':[1,1], knight:[2,1], ram:[3,1], tradecart:[4,1],
  sheep:[5,1], bear:[6,1], pop:[7,1],
  // A sheep carcass is a pile of food, so its HUD icon reuses the food (raw
  // meat) resource cell [3,4] rather than getting its own drawn cell.
  sheep_carcass:[3,4],
  // ---- row 2: town / economy buildings (TC age progression first).
  'TC-dark':[0,2], 'TC-feudal':[1,2], 'TC-castle':[2,2], HOUSE:[3,2], MILL:[4,2],
  FARM:[5,2], LCAMP:[6,2], MCAMP:[7,2],
  // ---- row 3: military + defenses (Watch Tower progression + walls adjacent).
  BARRACKS:[0,3], MARKET:[1,3], PTOWER:[2,3], 'WT-feudal':[3,3], 'WT-castle':[4,3],
  WALL:[5,3], SWALL:[6,3], GATE:[7,3],
  // ---- row 4: gates (cont.) + resources.
  SGATE:[0,4], 'gate-lock':[1,4], 'gate-unlock':[2,4], food:[3,4], wood:[4,4],
  gold:[5,4], stone:[6,4],
  // ---- row 5: action glyphs.
  back:[0,5], cancel:[1,5], rally:[2,5], idle:[3,5], bell:[4,5], home:[5,5],
  map:[6,5], compass:[7,5],
  // ---- row 6: menu / tech glyphs + age crests (Dark→Feudal→Castle).
  econ:[0,6], mil:[1,6], research:[2,6], reseed:[3,6], logo:[4,6],
  'age-dark':[5,6], 'age-feudal':[6,6], 'age-castle':[7,6],
  // Home button by age = the TOP of each age's Town Center (keep + flag, base
  // cropped) so it reads clearly at button size. Base `home:[5,5]` is the
  // pre-match/no-age fallback. Resolved via iconKey('home') (ui.js).
  'home-dark':[0,7], 'home-feudal':[1,7], 'home-castle':[2,7],
  // ---- unit stance glyphs (HUD stance buttons, js/ui.js): the four cells
  // right after the home buttons, in AoE2 order. The generated .icon-stance-*
  // CSS + shared sprite-icon class cover both skins.
  'stance-aggressive':[3,7], 'stance-defensive':[4,7],
  'stance-standground':[5,7], 'stance-passive':[6,7],
  // ---- garrison in/out glyphs (gate + directional arrow): load into / release
  // from a container (ram Garrison / Ungarrison buttons, js/ui.js).
  'garrison-in':[7,4], 'garrison-out':[7,7],
  // ---- rows 8-10 (sheet grown 8x8 -> 8x10 -> 8x11): the research/tech icons as
  // FULL cells (`up-<techkey>`), grouped by host building (keep in sync with
  // expand-sprites.py + BLDGS.researches). Shown as .research-tile icons — on the
  // parchment scroll (mobile) or plain command buttons (classic). Row 9 cols 6-7
  // hold the scroll roll caps (scroll-roll, scroll-roll-h); rows 8-9 filled up, so
  // Bodkin Arrow opens row 10 (cols 5-7 spare — draw there before growing again).
  'up-forging':[0,8], 'up-iron_casting':[1,8], 'up-scale_armor':[2,8], 'up-chain_mail':[3,8],
  'up-fletching':[4,8], 'up-masonry':[5,8], 'up-fortified_wall':[6,8], 'up-horse_collar':[7,8],
  'up-heavy_plow':[0,9], 'up-double_bit_axe':[1,9], 'up-bow_saw':[2,9], 'up-gold_mining':[3,9],
  'up-guilds':[4,9], 'up-wheelbarrow':[5,9], 'up-bodkin_arrow':[0,10], 'up-ballistics':[1,10],
  // the map's dragon (gaia): its 2D art rendered into the cell (drawDragonBody)
  dragon:[2,10],
  CASTLE:[3,10], trebuchet:[4,10],
  // research SCROLL roll caps (baked from scroll-ui.png): a vertical-cylinder roll
  // for the horizontal bottom-bar band (L/R caps, right one mirrored), and the
  // same roll rotated 90° for the vertical rail band (top/bottom caps). The paper
  // between them is a plain CSS gradient (matches the sprite's rgb 240,223,197),
  // so no paper cell is needed. Replaces the standalone scroll PNGs.
  'scroll-roll':[6,9], 'scroll-roll-h':[7,9],
};
// Sheet grid: 8 columns x 11 rows of 256px cells. background-size scales the
// sheet so one cell fills the element, so position is a fraction col/(COLS-1),
// row/(ROWS-1) — i.e. EVERY cell's position shifts when a row is added.
// Growing the sheet must therefore change nothing but these two numbers, so the
// derived values are published as custom properties: --sprite-bg-size plus one
// --cell-<key> per cell. CSS that can't carry an .icon-<key> class (::before /
// ::after, e.g. the research scroll's roll caps) uses var(--cell-<key>) and
// never a literal percentage.
const SHEET_COLS = 8, SHEET_ROWS = 11;
(function(){
  let vars = `--sprite-bg-size:${SHEET_COLS * 100}% ${SHEET_ROWS * 100}%;`, rules = '';
  for (const k in SPRITE_CELLS) {
    const cell = SPRITE_CELLS[k];
    const pos = `${(cell[0]/(SHEET_COLS-1)*100).toFixed(4)}% ${(cell[1]/(SHEET_ROWS-1)*100).toFixed(4)}%`;
    vars += `--cell-${k}:${pos};`;
    rules += `.icon-${k}{background-position:${pos};}\n`;
  }
  const st = document.createElement('style');
  st.id = 'sprite-cells';
  st.textContent = `:root{${vars}}\n${rules}`;
  document.head.appendChild(st);
})();

(function(){
const variant = window.UI_VARIANT || 'mobile';

const SWITCH_LABEL = variant === 'classic' ? '切换至移动版界面' : '切换至经典界面';

// Legal + provenance line shown under the main menu (the dark backdrop).
// ---- Menu icons: small ink-line drawings (the art's outline style), one set for every menu/overlay button ----
// (emoji read as generic and render differently per platform). menuIcon(name) -> inline SVG; lobby.js uses it too.
const MENU_ICONS = {
  load:    '<path d="M6 4h10a2 2 0 0 1 2 2v13H8a2 2 0 0 1-2-2z"/><path d="M6 17a2 2 0 0 0 2 2"/><path d="M9.5 9h5M9.5 12.5h5"/>',   // a scroll
  host:    '<path d="M5 21 15 3"/><path d="M19 21 9 3"/><path d="M15 3l4 2-3 2"/><path d="M9 3 5 5l3 2"/>',                       // crossed banners
  save:    '<rect x="4" y="9" width="16" height="10" rx="1"/><path d="M4 9a8 4 0 0 1 16 0"/><path d="M12 12v3"/>',               // a chest
  options: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  help:    '<path d="M4 5.5A2 2 0 0 1 6 4h5v15H6a2 2 0 0 0-2 1.5z"/><path d="M20 5.5A2 2 0 0 0 18 4h-5v15h5a2 2 0 0 1 2 1.5z"/>',  // a book
  back:    '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  pause:   '<path d="M9 5v14M15 5v14"/>',
  close:   '<path d="M6 6l12 12M18 6 6 18"/>',
  retry:   '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
  check:   '<path d="M5 12.5l4.5 4.5L19 7"/>',
  plus:    '<path d="M12 5v14M5 12h14"/>',
  map:     '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  ai:      '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 4v4M9.5 13h0M14.5 13h0"/>',
  learn:   '<path d="M6 21V4"/><path d="M6 4.5h11l-2.2 4 2.2 4H6"/>',                                                           // a marker flag
  editor:  '<path d="M14.5 5.5l4 4"/><path d="M4 20l9.5-9.5"/><path d="M12 4l8 8-3 3-8-8z"/>',
};
function menuIcon(name){
  return '<svg class="mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + MENU_ICONS[name] + '</svg>';
}
window.menuIcon = menuIcon;   // (lobby.js draws its buttons with it too: this file's body is a closure)

// A game sprite inline in the help text (the sheet's own icons: js/page-shell.js SPRITE_CELLS)
function hi(key){ return '<span class="help-ico sprite-icon icon-' + key + '" aria-hidden="true"></span>'; }

const DISCLAIMER_HTML = `本作是玩家自制的免费开源游戏，与微软、Xbox 游戏工作室、全效工作室及《帝国时代》系列无隶属关系。<a href="https://github.com/xintq/aoe/issues" target="_blank" rel="noopener">反馈中文版问题</a>。`;

// Desktop controls differ per skin: classic keeps the AoE2 left-select /
// right-command contract; the mobile skin uses the TAP model on desktop
// too (a left-click selects OR commands by context — see the mouseup
// dispatch in js/input.js).
const DESKTOP_HELP_ROWS = variant === 'classic'
  ? `<div class="help-kv"><span class="help-k">鼠标左键</span><span class="help-v">选择单位</span></div>
     <div class="help-kv"><span class="help-k">鼠标右键</span><span class="help-v">指挥所选单位</span></div>`
  : `<div class="help-kv"><span class="help-k">单击</span><span class="help-v">选择单位或向所选单位下令</span></div>
     <div class="help-kv"><span class="help-k">Shift + 单击</span><span class="help-v">将单位加入或移出选区</span></div>
     <div class="help-kv"><span class="help-k">拖动</span><span class="help-v">框选单位</span></div>
     <div class="help-kv"><span class="help-k">鼠标右键</span><span class="help-v">向所选单位下令</span></div>`;

document.body.insertAdjacentHTML('afterbegin', `
<canvas id="game"></canvas>
<div id="ui">
<div id="topbar">
<div class="res"><div class="res-icon sprite-icon icon-food"></div><span class="res-vils" id="rv-food"></span><div class="res-val" id="r-food">200</div></div>
<div class="res"><div class="res-icon sprite-icon icon-wood"></div><span class="res-vils" id="rv-wood"></span><div class="res-val" id="r-wood">200</div></div>
<div class="res"><div class="res-icon sprite-icon icon-gold"></div><span class="res-vils" id="rv-gold"></span><div class="res-val" id="r-gold">100</div></div>
<div class="res"><div class="res-icon sprite-icon icon-stone"></div><span class="res-vils" id="rv-stone"></span><div class="res-val" id="r-stone">200</div></div>
<div class="res pop-res"><div class="res-icon sprite-icon icon-pop" aria-hidden="true"></div><div class="res-val" id="r-pop">4/10</div></div>
<div class="res age-res"><div class="res-icon sprite-icon icon-age-dark" aria-hidden="true"></div><div class="res-val" id="r-age">黑暗时代</div></div>
<div id="net-stats" style="display:none;"></div>
</div>
</div>
<div id="pop-wrap">
  <div id="chat-btn" onclick="openChatInput()" style="display:none;" data-tip-label="聊天" data-tip-desc="给对手发送消息。"><span class="btn-emoji">💬</span></div>
  <div id="idle-btn" style="display:none;" onclick="selectIdleVillager()"><span class="btn-emoji sprite-icon icon-idle"></span></div>
  <div id="bell-btn" style="display:none;" onclick="toggleTownBell()"><span class="btn-emoji sprite-icon icon-bell"></span></div>
  <div id="eye-btn" style="display:none;" onclick="eyeBtnClick()"></div>
  <div id="map-btn" onclick="toggleMinimap()" data-tip-label="小地图" data-tip-desc="显示或隐藏小地图。"><span class="btn-emoji sprite-icon icon-map"></span></div>
  <div id="home-btn" onclick="focusTownCenter()" data-tip-label="返回城镇中心" data-tip-desc="将视角移至你的城镇中心。"><span class="btn-emoji sprite-icon icon-home"></span></div>
</div>
<div id="bottom">
<div id="actions"></div>
<div id="sel-info">
  <!-- Owner of a selection that is not yours (refreshSelOwner, js/ui.js). -->
  <div id="sel-owner" style="display:none;"></div>
  <div id="sel-portrait" ondblclick="toggleCameraFollow()" title="双击锁定视角并跟随该单位">⚔️</div>
  <!-- Classic-only HP readout slot, sits under the portrait (real AoE2
       placement). Mobile keeps HP inline in #sel-details and hides this. -->
  <div id="sel-hp"></div>
  <div id="sel-stats">
    <div id="sel-name">纪元时代</div>
    <div id="sel-details">点选单位，再点地图下令</div>
  </div>
  <div id="sel-grid"></div>
  <!-- Classic-only training-queue lane (real AoE2 shows the queue in the
       center panel). Mobile shows queue state on the train button badge
       instead and keeps this hidden. -->
  <div id="sel-queue"></div>
</div>
</div>
<div id="minimap-wrap"><canvas id="minimap"></canvas></div>
<div id="menu-btn" onclick="toggleMenu()" data-tip-label="菜单" data-tip-desc="打开游戏菜单和设置。"><span class="btn-emoji">☰</span></div>
<div id="view-btn" style="display:none;" onclick="viewBtnClick()"><span class="btn-emoji"></span></div>
<div id="fs-btn" onclick="toggleFullscreen()" data-tip-label="全屏" data-tip-desc="进入或退出全屏模式。"><span class="btn-emoji">⛶</span></div>
<div id="msg"></div>
<div id="dragon-timer" style="display:none;" onclick="dragonTimerClick()"><span id="dragon-timer-text"></span><div id="dragon-timer-bar"><div id="dragon-timer-fill"></div></div></div>
<div id="chat-log"></div>
<div id="chat-input-wrap" style="display:none;">
  <span id="chat-input-prefix">发给对手：</span>
  <input id="chat-input" type="text" maxlength="200" autocomplete="off" spellcheck="false">
</div>
<!-- VICTORY/DEFEAT end screen: DOM, not canvas, so it also shows over the 3D
     world view. "See Map" dismisses it to reveal the map (js/init.js seeMap). -->
<div id="game-over-screen" style="display:none;"><div id="game-over-band">
  <div id="game-over-word"></div><div id="game-over-line"></div>
</div></div>
<button type="button" id="see-map-btn" class="menu-action-btn" style="display:none;" onclick="seeMap()">${menuIcon('map')}查看地图</button>
<button type="button" id="scn-end-btn" class="menu-action-btn" style="display:none;" onclick="scenarioEndButton()"></button>
<!-- Scenario instructions + objectives (js/scenario-ui.js); hidden outside scenarios. -->
<div id="scn-card" style="display:none;">
  <button type="button" id="scn-head" onclick="toggleScenarioCard()"><span id="scn-title"></span><span id="scn-count"></span><span id="scn-chev"></span></button>
  <div id="scn-body">
    <div id="scn-text"></div>
    <ul id="scn-goals"></ul>
  </div>
</div>
<!-- Player list: colour, name, team, age, score (refreshPlayerList, js/ui.js). -->
<div id="player-list" style="display:none;">
  <button type="button" id="pl-head" onclick="togglePlayerList()"><span id="pl-title">玩家</span><span id="pl-chev"></span></button>
  <div id="pl-body"></div>
</div>
<div id="mp-disconnect-overlay" style="display:none;">
  <div id="mp-disconnect-box">
    <div id="mp-disconnect-title">连接中断</div>
    <div id="mp-disconnect-text"></div>
    <div id="mp-disconnect-spinner"></div>
    <button type="button" id="mp-disconnect-save" class="menu-action-btn" style="display:none;" onclick="saveGameToFile()">${menuIcon('save')}保存游戏</button>
    <button type="button" id="mp-disconnect-kick" class="menu-action-btn" style="display:none;" onclick="standInForMissing()">${menuIcon('ai')}由 AI 接管并继续游戏</button>
    <button type="button" id="mp-pause-resume" class="menu-action-btn" style="display:none;" onclick="setMatchPause(false)">继续游戏</button>
  </div>
</div>
<div id="mp-missing-banner" style="display:none;">
  <span id="mp-missing-text"></span>
  <button type="button" id="mp-missing-ai" style="display:none;" onclick="standInForMissing()">立即交给 AI</button>
</div>
<div id="mp-seat-picker" style="display:none;position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,0.72);align-items:center;justify-content:center;">
  <div id="mp-seat-picker-box" style="background:#2b2b2b;border:2px solid #555;border-radius:8px;padding:22px 26px;max-width:90vw;text-align:center;color:#eee;">
    <div id="mp-seat-picker-title" style="font-size:20px;font-weight:bold;margin-bottom:6px;">重新加入对局</div>
    <div id="mp-seat-picker-text" style="opacity:0.8;margin-bottom:14px;">请选择掉线前使用的玩家席位</div>
    <div id="mp-seat-picker-list" style="display:flex;flex-direction:column;gap:8px;"></div>
  </div>
</div>
<div id="help-hint"></div>
<!-- AI script editor (js/aiscript-ui.js): a custom AI Plan, pasted, opened from a file or hand-edited, checked as you type. -->
<div id="aiscript-editor" style="display:none;" onclick="if(event.target===this)closeAIScriptEditor()">
  <div id="aiscript-box">
    <div id="aiscript-head"><b>自定义 AI 策略</b><span id="aiscript-status"></span></div>
    <div id="aiscript-help">使用 JSON 编写规则。满足一条规则的所有条件后，<code>set</code> 中的设置即生效并持续有效。</div>
    <div class="aiscript-list">选用预设：<span id="aiscript-presets"></span></div>
    <div class="aiscript-list" id="aiscript-mine-row">已保存：<span id="aiscript-mine"></span></div>
    <textarea id="aiscript-text" spellcheck="false" oninput="checkAIScriptEditor()"></textarea>
    <ul id="aiscript-errors"></ul>
    <div id="aiscript-buttons">
      <button type="button" class="aiscript-preset" onclick="byId('aiscript-file').click()">打开文件…</button>
      <button type="button" class="aiscript-preset" id="aiscript-download" onclick="downloadAIScriptEditor()">保存文件</button>
      <input type="file" id="aiscript-file" accept=".json,.js,application/json" style="display:none" onchange="openAIScriptFile(this)">
      <span class="aiscript-spacer"></span>
      <button type="button" class="menu-action-btn" onclick="closeAIScriptEditor()">${menuIcon('close')}取消</button>
      <button type="button" id="aiscript-save" class="menu-action-btn" onclick="saveAIScriptEditor()">${menuIcon('check')}使用此策略</button>
    </div>
  </div>
</div>
<div id="help-overlay" style="display:none;" onclick="if(event.target===this)toggleHelp()">
  <div id="help-box">
    <button type="button" id="help-close" onclick="toggleHelp()" aria-label="关闭">${menuIcon('close')}</button>
    <h2>玩法指南</h2>

    <div class="help-section">
      <h4>操作方式</h4>
      <div class="help-controls">
        <div class="help-controls-col">
          <div class="help-controls-title">键盘、鼠标与触控板</div>
          ${DESKTOP_HELP_ROWS}
          <div class="help-kv"><span class="help-k">方向键 / 中键拖动</span><span class="help-v">平移地图</span></div>
          <div class="help-kv"><span class="help-k">点击小地图</span><span class="help-v">跳到该位置</span></div>
          <div class="help-kv"><span class="help-k">鼠标滚轮 / 双指捏合</span><span class="help-v">缩放地图</span></div>
          <div class="help-kv"><span class="help-k">触控板双指滑动</span><span class="help-v">平移地图。如果滑动时地图缩放，可在“设置 → 地图滚动”中选择“平移”。</span></div>
        </div>
        <div class="help-controls-col">
          <div class="help-controls-title">触屏</div>
          <div class="help-kv"><span class="help-k">轻点单位</span><span class="help-v">选择单位</span></div>
          <div class="help-kv"><span class="help-k">轻点地图</span><span class="help-v">指挥所选单位移动、采集或攻击</span></div>
          <div class="help-kv"><span class="help-k">拖动</span><span class="help-v">移动视角</span></div>
          <div class="help-kv"><span class="help-k">双指捏合</span><span class="help-v">缩放</span></div>
        </div>
      </div>
    </div>

    <div class="help-section">
      <h4>胜利条件</h4>
      <p>保护你的<b>城镇中心</b> ${hi('TC-dark')} 和村民。城镇中心可训练村民、接收资源和升级时代。即使城镇中心被摧毁，只要还有村民，就能重建。一名玩家失去全部城镇中心和村民后即被击败。击败敌方所有玩家，你的阵营就能获胜。</p>
    </div>

    <div class="help-section">
      <h4>采集资源</h4>
      <div class="help-row">${hi('wood')}<span>树木 → <b>木材</b>（建造建筑、训练弓箭手和攻城冲车）</span></div>
      <div class="help-row">${hi('food')}<span>绵羊、浆果和农田 → <b>食物</b>（训练村民和士兵、升级时代）</span></div>
      <div class="help-row">${hi('gold')}<span>金矿 → <b>黄金</b>（训练士兵、升至城堡时代）</span></div>
      <div class="help-row">${hi('stone')}<span>石矿 → <b>石料</b>（建造石墙和防御塔）</span></div>
      <p>选中村民后点选资源即可采集。村民装满后会自行运回。把<b>伐木场</b> ${hi('LCAMP')}、<b>磨坊</b> ${hi('MILL')} 或<b>采矿场</b> ${hi('MCAMP')} 建在相应资源旁，可缩短往返路程。农田 ${hi('FARM')} 耗尽时会响起提示音。花少量木材即可补种，也可在磨坊预付补种费用。</p>
    </div>

    <div class="help-section">
      <h4>建造</h4>
      <div class="help-row">${hi('HOUSE')}<span>住房可增加 5 人口上限。达到上限后，需先建房才能继续训练单位。</span></div>
      <div class="help-row">${hi('BARRACKS')}<span>兵营可训练士兵、研究武器与护甲、升级城墙。</span></div>
      <div class="help-row">${hi('WALL')}<span>城墙与 ${hi('PTOWER')} 防御塔可以阻挡来袭的敌人。木栅墙和木塔消耗木材。进入封建时代后，选中木栅墙或木塔，点<b>改为石制</b>或<b>升级瞭望塔</b>即可将其改建为石制防御工事。</span></div>
      <div class="help-row">${hi('GATE')}<span>城门会为己方和盟友开启。选中城门后点<b>锁定</b>，所有单位都将无法通过。点<b>解锁</b>可恢复通行。</span></div>
      <p>选中村民，点<b>经济建筑</b>或<b>军事建筑</b>，选好建筑后再点地面即可开工。</p>
    </div>

    <div class="help-section">
      <h4>升级时代</h4>
      <p>开局处于<b>黑暗时代</b>。在<b>城镇中心</b>花费 500 食物可升至<b>封建时代</b>，解锁长矛兵、弓箭手、侦察骑兵、瞭望塔、石墙和市场。再花费 800 食物和 200 黄金可升至<b>城堡时代</b>，解锁骑士和攻城冲车。</p>
      <p>升级时代还会解锁新科技。在磨坊研究耕作，在伐木场研究伐木，在采矿场研究采矿，在城镇中心研究独轮车，在兵营研究武器、护甲与城墙。</p>
    </div>

    <div class="help-section">
      <h4>市场与贸易</h4>
      <p>进入封建时代后可建造<b>市场</b> ${hi('MARKET')}，用黄金买卖资源。所有玩家的交易都会影响价格。派<b>贸易马车</b> ${hi('tradecart')} 往返于其他玩家的市场，还能持续赚取<b>黄金</b>。路程越远，每趟赚得越多。</p>
    </div>

    <div class="help-section">
      <h4>兵种克制</h4>
      <div class="help-row">${hi('spearman')}<span>长矛兵<b>克制</b> ${hi('scout')} 侦察骑兵和 ${hi('knight')} 骑士，对骑兵有高额伤害加成。</span></div>
      <div class="help-row">${hi('scout')}<span>侦察骑兵<b>克制</b> ${hi('archer')} 弓箭手，护甲可抵挡大部分箭矢伤害。</span></div>
      <div class="help-row">${hi('archer')}<span>弓箭手<b>克制</b> ${hi('spearman')} 长矛兵等移动缓慢的步兵。</span></div>
      <div class="help-row">${hi('knight')}<span>骑士是战力强、速度快的骑兵，由城堡训练，要提防长矛兵。</span></div>
      <div class="help-row">${hi('militia')}<span>民兵攻守均衡，攻击建筑时有伤害加成。</span></div>
      <div class="help-row">${hi('ram')}<span>攻城冲车在城堡时代解锁，擅长摧毁建筑和城墙，能抵挡弓箭，近战却十分脆弱。选中步兵后点己方冲车，即可进驻。</span></div>
      <p>搭配不同兵种，避免整支部队都被同一种敌军克制。</p>
    </div>

    <div class="help-section">
      <h4>防守</h4>
      <p>遇袭时，点右下角的<b>城镇警钟</b> ${hi('bell')}。村民会躲进城镇中心和防御塔，驻军还会增加箭矢数量。再次敲钟，村民便会复工。受攻击的己方单位和建筑会在小地图上<b>闪烁白光</b>。</p>
    </div>

    <div class="help-section">
      <h4>巨龙</h4>
      <p>巨龙沉睡在地图中央。靠近会将它惊醒，它会喷火焚烧周围的目标。选中一只<b>绵羊</b>，像下达攻击命令一样点选巨龙，把羊献给它。巨龙吃掉羊后会升空，听你指挥<b>一分钟</b>（4 倍速为 30 秒，1 倍速为两分钟）。你可以指挥它飞越城墙和森林，用龙焰攻击目标。只有弓箭手、防御塔和城镇中心的箭能射中它。时间一到，它便回巢沉睡，几分钟后才会再次接受献祭。</p>
    </div>

    <div class="help-section">
      <h4>视角与托管</h4>
      <p><b>角色模式：</b>选中单位后点眼睛按钮，即可从它身后以 3D 视角跟随并亲自操控。开启<b>设置 → 城镇托管</b>，可把经济、建造和军队交给 AI 管理。<b>设置 → 视角</b>可随时切换 2D 地图和 3D 世界。</p>
    </div>

    <div class="help-section"${multiplayerEnabled() ? '' : ' style="display:none;"'}>
      <h4>与好友联机</h4>
      <p>在主菜单选择<b>多人游戏</b>，把邀请链接或二维码分享给朋友。每局最多 <b>10 名玩家</b>，可自由组合真人和 AI。掉线后的处理方式由房主决定，可暂停等候重连、让 AI 临时接管城镇，或继续对局并保留城镇现状。所有玩家都能在菜单中暂停游戏。</p>
    </div>

    <div class="help-section">
      <h4>致谢</h4>
      <p>感谢参与测试并提出宝贵反馈的 <b>Jeremy Ilagan</b>、<b>Orr Ashenberg</b>、<b>Jordan Hoff</b> 和 <b>Qing Feng</b>。</p>
    </div>
  </div>
</div>
<div id="tooltip" role="tooltip" aria-hidden="true"></div>

<div id="tutorial">
<div id="menu-scale-wrap">
<div id="tutorial-box">
<div class="menu-shell">
  <div class="menu-hero">
    <div class="title-pane">
      <img id="title-logo" src="logo.jpg" alt="">
      <h1 class="game-title">纪元时代</h1>
    </div>
  </div>

  <div class="menu-content">
    <div class="menu-divider"></div>

    <!-- Two-level menu: #menu-panel-main holds the big actions; the
         settings grid lives in #menu-panel-options behind the Options
         button. showMenuPanel() (js/init.js) swaps them; the menu always
         opens on 'main'. -->
    <!-- Match Setup: what the match is, before it starts. Speed sits here until a match runs, then in Settings
         (syncLiveOptions, js/init.js). -->
    <div id="menu-panel-setup" style="display:none;">
      <div class="learn-heading">对局设置</div>
      <div class="setup-grid">
      <div class="setup-row" id="opt-match">
        <div class="setup-col">
          <h3>玩家</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="players" value="2" checked><span title="1 对 1">2</span></label><label class="opt-pill"><input type="radio" name="players" value="4"><span title="2 对 2">4</span></label></div>
        </div>
        <div class="setup-col">
          <h3>难度</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="difficulty" value="easy" checked><span title="简单">简</span></label><label class="opt-pill"><input type="radio" name="difficulty" value="standard"><span title="中等">中</span></label><label class="opt-pill"><input type="radio" name="difficulty" value="hard"><span title="困难">难</span></label></div>
        </div>
        <div class="setup-col setup-col-wide">
          <h3>地图大小</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="mapsize" value="small"><span title="小型">小</span></label><label class="opt-pill"><input type="radio" name="mapsize" value="medium" checked><span title="中型">中</span></label><label class="opt-pill"><input type="radio" name="mapsize" value="large"><span title="大型">大</span></label><label class="opt-pill"><input type="radio" name="mapsize" value="huge"><span title="超大">超大</span></label></div>
        </div>
      </div>
      <div class="setup-row" id="opt-aiplan">
        <div class="setup-col setup-col-wide" title="选择预设或使用自己的脚本来决定 AI 的策略">
          <h3>AI 策略</h3>
          <div class="opt-pills" id="aiplan-pills"></div>
        </div>
      </div>
      <div class="setup-row" id="setup-speed-row">
        <div class="setup-col" title="关闭战争迷雾后，所有玩家和 AI 均可看见整张地图">
          <h3>迷雾</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="fogmode" value="fog" checked><span>开</span></label><label class="opt-pill"><input type="radio" name="fogmode" value="open"><span>关</span></label></div>
        </div>
        <div class="setup-col" title="地图中央沉睡的巨龙">
          <h3>巨龙</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="dragonmode" value="on" checked><span>开</span></label><label class="opt-pill"><input type="radio" name="dragonmode" value="off"><span>关</span></label></div>
        </div>
        <div class="setup-col" id="opt-speed-row">
          <h3>速度</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="gamespeed" value="2" checked><span>慢速</span></label><label class="opt-pill"><input type="radio" name="gamespeed" value="4"><span>快速</span></label></div>
        </div>
      </div>
      </div>
      <div class="menu-button-container">
        <button type="button" class="menu-action-btn" onclick="showMenuPanel('main')">${menuIcon('back')}返回</button>
        <button type="button" id="setup-start-btn" class="menu-action-btn" onclick="onStartClicked()">开始对局</button>
      </div>
    </div>

    <!-- Settings: your own sound and screen, the same before and during a match. View and Town AI act the moment
         they're clicked; Town AI (and Speed, for whoever sets it) shows only in a match. -->
    <div id="menu-panel-options" style="display:none;">
      <div class="learn-heading">设置</div>
    <div class="setup-grid" id="opt-groups">
      <div class="setup-row setup-row-audio">
        <div class="setup-col setup-col-wide">
          <h3>音效</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="soundmode" value="all" checked><span>全部</span></label><label class="opt-pill"><input type="radio" name="soundmode" value="alerts"><span>仅提示音</span></label><label class="opt-pill"><input type="radio" name="soundmode" value="off"><span>关</span></label></div>
        </div>
        <div class="setup-col">
          <h3>音乐</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="music" value="on" checked><span>开</span></label><label class="opt-pill"><input type="radio" name="music" value="off"><span>关</span></label></div>
        </div>
      </div>
      <div class="setup-row setup-row-view" id="opt-live-row">
        <div class="setup-col" id="view-col">
          <h3>视角</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="viewmode" value="2d" onchange="setViewMode('2d')"><span title="2D 地图">2D</span></label><label class="opt-pill"><input type="radio" name="viewmode" value="3d" onchange="setViewMode('3d')"><span title="3D 世界">3D</span></label></div>
        </div>
        <div class="setup-col" id="townai-col" title="操控角色时，让 AI 管理城镇的经济、建筑和军队">
          <h3>城镇托管</h3>
          <div class="opt-pills"><label class="opt-pill"><input type="radio" name="townai" value="on" onchange="setTownAI(true)"><span>开</span></label><label class="opt-pill"><input type="radio" name="townai" value="off" checked onchange="setTownAI(false)"><span>关</span></label></div>
        </div>
      </div>
      <div class="setup-row">
        <div class="setup-col setup-col-wide">
          <h3 id="map-wheel-label">地图滚动</h3>
          <div class="opt-pills" role="radiogroup" aria-labelledby="map-wheel-label">
            <label class="opt-pill"><input type="radio" name="mapwheel" value="auto" checked><span>自动识别</span></label>
            <label class="opt-pill"><input id="map-wheel-pan" type="radio" name="mapwheel" value="pan"><span title="滚动平移地图，双指捏合或 Ctrl 加滚轮可缩放">平移</span></label>
            <label class="opt-pill"><input id="map-wheel-zoom" type="radio" name="mapwheel" value="zoom"><span title="滚动缩放地图，方向键或中键拖动可平移">缩放</span></label>
          </div>
        </div>
      </div>
    </div>
      <div class="menu-button-container" id="options-back-row">
        <button type="button" id="options-back-btn" class="menu-action-btn" onclick="closeOptionsPanel()">${menuIcon('back')}返回</button>
      </div>
    </div>

    <!-- Learn to Play: the tutorial lessons (js/scenario-ui.js fills #learn-list). -->
    <div id="menu-panel-learn" style="display:none;">
      <div class="learn-heading">新手教程</div>
      <div id="learn-list"></div>
      <div class="menu-button-container">
        <button type="button" class="menu-action-btn learn-back" onclick="showMenuPanel('main')">${menuIcon('back')}返回</button>
      </div>
    </div>

    <div id="menu-panel-main">
    <div id="game-over-banner" style="display:none;">
      <div id="game-over-title"></div>
      <div id="game-over-sub"></div>
    </div>

    <div class="menu-button-container" id="start-row">
      <button type="button" class="menu-action-btn" id="continue-autosave-btn" style="display:none;">继续上次对局 <small id="autosave-time"></small></button>
      <button type="button" id="resume-game-btn" class="menu-action-btn" onclick="toggleMenu()" style="display: none;">
        继续游戏
      </button>
      <button type="button" id="start-game-btn" class="menu-action-btn" onclick="handleStartButton()" disabled>
        正在加载…
      </button>
      <!-- Lives here (next to Resume/Restart), not in #save-load-row, so
           the mid-game menu is one balanced row (Resume | Save | Help)
           instead of a wide Resume row with a small, off-center Save
           button stacked awkwardly underneath it. Hidden by default (no
           match exists on this pre-game screen) — see
           restoreMenuForMatch()/applyMenuMode('ingame') in js/init.js. -->
      <button type="button" id="pause-game-btn" class="menu-action-btn" onclick="setMatchPause(true)" style="display:none;">${menuIcon('pause')}暂停</button>
      <button type="button" id="save-game-btn" class="menu-action-btn" onclick="saveGameToFile()" style="display:none;">${menuIcon('save')}保存</button>
      <button type="button" id="learn-btn" class="menu-action-btn" onclick="showMenuPanel('learn')">${menuIcon('learn')}新手教程</button>
    </div>
    <div class="menu-row-pair" id="load-mp-pair">
      <div class="menu-button-container" id="save-load-row">
        <button type="button" id="load-game-btn" class="menu-action-btn" onclick="triggerLoadDialog()">${menuIcon('load')}读取存档</button>
        <!-- Scenario Editor link hidden for now (editor.html still works by direct
             URL); flip the display back on to re-expose it in the menu. -->
        <button type="button" id="editor-btn" class="menu-action-btn" onclick="location.href='editor.html'" style="display:none;">${menuIcon('editor')}场景编辑器</button>
      </div>
      <div class="menu-button-container" id="mp-row"${multiplayerEnabled() ? '' : ' style="display:none;"'}>
        <button type="button" id="host-game-btn" class="menu-action-btn" onclick="onHostClicked()">${menuIcon('host')}多人游戏</button>
      </div>
    </div>
    <div class="menu-row-pair" id="misc-row">
      <div class="menu-button-container">
        <button type="button" id="options-btn" class="menu-action-btn" onclick="showMenuPanel('options')">${menuIcon('options')}设置</button>
      </div>
      <div class="menu-button-container">
        <button type="button" id="help-btn" class="menu-action-btn" onclick="toggleHelp()">${menuIcon('help')}帮助</button>
      </div>
    </div>
    <input type="file" id="load-file-input" accept="application/json,.json" style="display:none" onchange="loadGameFromFile(this.files[0]); this.value='';">
    <!-- Shown once hosting starts (link + waiting-for-opponent status) or
         while a guest is auto-connecting from a ?join= link. Plain
         display:none/flex toggling, same pattern as #help-overlay. -->
    <div id="mp-status-panel" style="display:none;">
      <div id="mp-status-text"></div>
      <div id="mp-link-row" style="display:none;">
        <input type="text" id="mp-link-box" readonly onclick="this.select()">
        <button type="button" id="mp-copy-link-btn" class="menu-action-btn" onclick="copyMpLink()">复制链接</button>
      </div>
      <div id="mp-qr" style="display:none;"></div>
      <div id="mp-share-note" style="display:none;">所有玩家均可通过此链接加入</div>
      <button type="button" id="mp-cancel-btn" class="menu-action-btn" style="display:none;" onclick="cancelHosting()">${menuIcon('close')}取消</button>
      <button type="button" id="mp-retry-btn" class="menu-action-btn" style="display:none;" onclick="attemptGuestJoin()">${menuIcon('retry')}重新连接</button>
    </div>
    </div>

    <!-- Pre-match multiplayer lobby ("handshake"). Third sibling panel next to
         #menu-panel-main / #menu-panel-options, swapped in by showMenuPanel
         ('lobby'). All dynamic content (seat rows, color swatches) is built by
         js/lobby.js into the containers below; the settings segmented controls
         are host-interactive / guest-read-only. Reuses .setup-grid/.segmented/
         .menu-action-btn and the .chat-line log styling. -->
    <div id="menu-panel-lobby" style="display:none;">
      <div id="lobby-heading" class="menu-divider"></div>
      <div id="lobby-roster"></div>
      <!-- The invite link stays available inside the lobby while seats
           remain (renderLobby toggles it) — more friends can join pre-Start. -->
      <div id="lobby-invite-row" style="display:none;">邀请链接：<input type="text" id="lobby-invite-link" readonly onclick="this.select()"></div>
      <div class="lobby-addai-row" id="lobby-addai-row">
        <button type="button" id="lobby-addai-btn" class="menu-action-btn" onclick="lobbyAddAi()">${menuIcon('plus')}添加 AI</button>
        <div class="segmented" id="lobby-aidiff-seg">
          <label class="segment"><input type="radio" name="lobbyaidiff" value="easy" checked><span title="简单">简</span></label>
          <label class="segment"><input type="radio" name="lobbyaidiff" value="standard"><span title="中等">中</span></label>
          <label class="segment"><input type="radio" name="lobbyaidiff" value="hard"><span title="困难">难</span></label>
        </div>
      </div>
      <div class="setup-grid" id="lobby-settings-grid">
        <div class="setup-row">
          <div class="setup-col">
            <h3>地图大小</h3>
            <div class="segmented" id="lobby-mapsize-seg">
              <label class="segment"><input type="radio" name="lobbymapsize" value="small"><span title="小型">小</span></label>
              <label class="segment"><input type="radio" name="lobbymapsize" value="medium" checked><span title="中型">中</span></label>
              <label class="segment"><input type="radio" name="lobbymapsize" value="large"><span title="大型">大</span></label>
              <label class="segment"><input type="radio" name="lobbymapsize" value="huge"><span title="超大">超大</span></label>
            </div>
          </div>
          <div class="setup-col">
            <h3>速度</h3>
            <div class="segmented" id="lobby-speed-seg">
              <label class="segment"><input type="radio" name="lobbyspeed" value="2" checked><span>慢速</span></label>
              <label class="segment"><input type="radio" name="lobbyspeed" value="4"><span>快速</span></label>
            </div>
          </div>
          <div class="setup-col">
            <h3>地图</h3>
            <div class="segmented" id="lobby-fog-seg">
              <label class="segment"><input type="radio" name="lobbyfog" value="fog" checked><span title="战争迷雾">迷雾</span></label>
              <label class="segment"><input type="radio" name="lobbyfog" value="open"><span title="所有玩家和 AI 均可看见整张地图">全图可见</span></label>
            </div>
          </div>
          <div class="setup-col">
            <h3>巨龙</h3>
            <div class="segmented">
              <label class="segment"><input type="radio" name="lobbydragon" value="on" checked><span>开</span></label>
              <label class="segment"><input type="radio" name="lobbydragon" value="off"><span>关</span></label>
            </div>
          </div>
        </div>
        <div class="setup-row">
          <div class="setup-col">
            <h3>玩家掉线后</h3>
            <div class="segmented" id="lobby-drop-seg">
              <label class="segment"><input type="radio" name="lobbydrop" value="wait"><span title="暂停对局，直到掉线玩家重连或房主将该城镇交给 AI">等待重连</span></label>
              <label class="segment"><input type="radio" name="lobbydrop" value="ai" checked><span title="继续对局，一分钟后由 AI 代管城镇，直至玩家重连">AI 接管</span></label>
              <label class="segment"><input type="radio" name="lobbydrop" value="idle"><span title="继续对局，保留其城镇现状，玩家可随时重连">继续对局</span></label>
            </div>
          </div>
        </div>
      </div>
      <div id="lobby-chat-log"></div>
      <div id="lobby-chat-input-wrap">
        <input id="lobby-chat-input" type="text" maxlength="200" autocomplete="off" spellcheck="false" placeholder="输入消息…">
      </div>
      <div id="lobby-hint" class="lobby-hint" style="display:none;"></div>
      <div class="menu-button-container">
        <button type="button" id="lobby-ready-btn" class="menu-action-btn" style="display:none;" onclick="onLobbyReadyClicked()">${menuIcon('check')}准备就绪</button>
        <button type="button" id="lobby-start-btn" class="menu-action-btn" style="display:none;" onclick="onLobbyStartClicked()" disabled>开始对局</button>
        <button type="button" id="lobby-leave-btn" class="menu-action-btn" onclick="onLobbyLeaveClicked()">${menuIcon('close')}离开大厅</button>
      </div>
    </div>
  </div>
</div>
</div>
<div id="ui-switch-row"><a id="ui-switch-link" href="#">${SWITCH_LABEL}</a></div>
<div id="menu-disclaimer">${DISCLAIMER_HTML}</div>
</div>
</div>
`);
})();
