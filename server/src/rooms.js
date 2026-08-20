"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRoom = createRoom;
exports.getRoom = getRoom;
exports.resetRoom = resetRoom;
exports.deleteRoom = deleteRoom;
const gameEngine_1 = require("./gameEngine");
const rooms = {};
function createRoom() {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    rooms[code] = {
        code,
        players: {},
        game: new gameEngine_1.GameEngine()
    };
    return rooms[code];
}
function getRoom(code) {
    return rooms[code];
}
function resetRoom(code) {
    const room = rooms[code];
    if (room) {
        room.game = new gameEngine_1.GameEngine();
    }
    return room;
}
function deleteRoom(code) {
    delete rooms[code];
}
