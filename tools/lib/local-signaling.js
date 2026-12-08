// Both game origins and every peer are on this runner. Playwright fulfills PeerJS signaling in memory.
function localSignaling(base){
  const host = new URL(base);
  if (!['localhost', '127.0.0.1', '[::1]'].includes(host.hostname)) throw new Error('Tests require a loopback game server');
  const guestSite = new URL('/aoe/', base);
  guestSite.hostname = host.hostname === 'localhost' ? '127.0.0.1' : 'localhost';
  const config = { multiplayerEnabled: true, publicGameUrl: guestSite.href, turnEndpoint: '', goatCounterEndpoint: '' };
  const peers = new Map();
  let nextId = 0;
  return async context => {
    // ICE uses native sockets outside Playwright's HTTP interception. PeerJS also probes WebRTC before the game starts.
    await context.addInitScript(() => {
      window.RTCPeerConnection = class extends window.RTCPeerConnection {
        constructor(options) { super({ ...options, iceServers: [] }); }
        setConfiguration(options) { super.setConfiguration({ ...options, iceServers: [] }); }
      };
    });
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === 'https://0.peerjs.com' && url.pathname === '/peerjs/id')
        return route.fulfill({ body: 'test-room-' + (++nextId), headers: { 'Access-Control-Allow-Origin': '*' } });
      if (url.origin !== host.origin && url.origin !== guestSite.origin) return route.abort('blockedbyclient');
      if (url.pathname.endsWith('/js/site-config.js'))
        return route.fulfill({ contentType: 'application/javascript', body: 'window.AOE_SITE_CONFIG = ' + JSON.stringify(config) });
      return route.continue();
    });
    await context.routeWebSocket('**/*', socket => {
      const url = new URL(socket.url());
      if (url.origin !== 'wss://0.peerjs.com' || url.pathname !== '/peerjs') {
        socket.close({ code: 1008, reason: 'Unexpected test signaling endpoint' });
        return;
      }
      const id = url.searchParams.get('id');
      if (peers.has(id)) { socket.send(JSON.stringify({ type: 'ID-TAKEN' })); return; }
      peers.set(id, socket);
      socket.onClose(() => { if (peers.get(id) === socket) peers.delete(id); });
      socket.onMessage(raw => {
        const message = JSON.parse(String(raw));
        if (peers.has(message.dst)) peers.get(message.dst).send(JSON.stringify({ ...message, src: id }));
        else if (message.type === 'OFFER') socket.send(JSON.stringify({ type: 'EXPIRE', src: message.dst }));
      });
      socket.send(JSON.stringify({ type: 'OPEN' }));
    });
  };
}
module.exports = { localSignaling };
