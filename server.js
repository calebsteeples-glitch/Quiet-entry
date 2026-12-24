const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const crypto = require('crypto');

const app = express();
app.get('/', (_req, res) => res.send('Quiet Entry multiplayer lobby server is running.'));
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*', methods: ['GET', 'POST'] } });
const rooms = new Map();
const makeCode = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code;
  do { code = Array.from(crypto.randomBytes(6), b => chars[b % chars.length]).join(''); }
  while (rooms.has(code));
  return code;
};
const publicPlayers = room => [...room.players.values()].map(p => ({ id: p.id, name: p.name }));
function leaveRoom(socket) {
  const code = socket.data.room;
  if (!code) return;
  const room = rooms.get(code);
  if (room) {
    room.players.delete(socket.id);
    socket.leave(code);
    if (!room.players.size) rooms.delete(code);
    else io.to(code).emit('room-update', { players: publicPlayers(room) });
  }
  socket.data.room = null;
}
io.on('connection', socket => {
  socket.on('create-room', () => {
    leaveRoom(socket);
    const code = makeCode();
    const room = { players: new Map() };
    rooms.set(code, room);
    room.players.set(socket.id, { id: socket.id, name: 'Host' });
    socket.join(code);
    socket.data.room = code;
    socket.emit('room-created', { code, players: publicPlayers(room) });
  });
  socket.on('join-room', ({ code } = {}) => {
    leaveRoom(socket);
    code = String(code || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return socket.emit('room-error', { message: 'Room not found. Check the code.' });
    if (room.players.size >= 4) return socket.emit('room-error', { message: 'That room is full (4 players maximum).' });
    room.players.set(socket.id, { id: socket.id, name: `Operator ${room.players.size + 1}` });
    socket.join(code);
    socket.data.room = code;
    socket.emit('room-joined', { code, players: publicPlayers(room) });
    io.to(code).emit('room-update', { players: publicPlayers(room) });
  });
  socket.on('disconnect', () => leaveRoom(socket));
});
const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Quiet Entry lobby server listening on ${port}`));
