"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const cors_1 = __importDefault(require("cors"));
const rooms_1 = require("./rooms");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
const server = http_1.default.createServer(app);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    socket.on('create_room', () => {
        const room = (0, rooms_1.createRoom)();
        room.players.w = socket.id; // Creator gets White by default
        socket.join(room.code);
        socket.emit('room_created', { roomCode: room.code });
        console.log(`Room created: ${room.code} by ${socket.id}`);
    });
    socket.on('join_room', ({ roomCode }) => {
        const room = (0, rooms_1.getRoom)(roomCode);
        if (!room) {
            socket.emit('room_error', { message: 'Room not found' });
            return;
        }
        if (!room.players.w && room.players.b !== socket.id) {
            room.players.w = socket.id;
        }
        else if (!room.players.b && room.players.w !== socket.id) {
            room.players.b = socket.id;
        }
        else if (room.players.w !== socket.id && room.players.b !== socket.id) {
            socket.emit('room_error', { message: 'Room is full' });
            return;
        }
        socket.join(roomCode);
        const color = room.players.w === socket.id ? 'w' : 'b';
        socket.emit('room_joined', {
            color,
            fen: room.game.getFen(),
            moveHistory: room.game.getStatus().moveHistory
        });
        console.log(`User ${socket.id} joined ${roomCode} as ${color}`);
        // Notify opponent if reconnected
        socket.to(roomCode).emit('opponent_reconnected', {});
    });
    socket.on('make_move', ({ roomCode, from, to, promotion }) => {
        const room = (0, rooms_1.getRoom)(roomCode);
        if (!room)
            return;
        // Validation to ensure only the right player can move
        const color = room.players.w === socket.id ? 'w' : (room.players.b === socket.id ? 'b' : null);
        if (color !== room.game.getTurn())
            return; // Not their turn or spectator
        const moveResult = room.game.move(from, to, promotion);
        if (moveResult) {
            const status = room.game.getStatus();
            io.to(roomCode).emit('move_made', {
                fen: room.game.getFen(),
                move: moveResult,
                isCheck: status.isCheck,
                isCheckmate: status.isCheckmate,
                isStalemate: status.isStalemate,
                isDraw: status.isDraw,
                turn: status.turn
            });
        }
    });
    // Handle rematch
    // To make it simple, if one player requests, we reset
    socket.on('rematch_requested', ({ roomCode }) => {
        const room = (0, rooms_1.getRoom)(roomCode);
        if (!room)
            return;
        // Reset room
        (0, rooms_1.resetRoom)(roomCode);
        io.to(roomCode).emit('game_reset', { fen: room.game.getFen() });
    });
    socket.on('disconnecting', () => {
        for (const roomCode of socket.rooms) {
            if (roomCode !== socket.id) {
                socket.to(roomCode).emit('opponent_disconnected', {});
            }
        }
    });
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
