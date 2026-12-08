// Test-only PeerJS registration and signaling. Browsers negotiate real WebRTC data channels.
function localSignaling(){
  const peers = new Map();
  let nextId = 0;
  return async context => {
    await context.route('https://0.peerjs.com/**/id?*', route =>
      route.fulfill({ body: 'test-room-' + (++nextId), headers: { 'Access-Control-Allow-Origin': '*' } }));
    await context.routeWebSocket(/^wss:\/\/0\.peerjs\.com\//, socket => {
      const id = new URL(socket.url()).searchParams.get('id');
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
