import { GameEngine } from './gameEngine';

export interface Room {
    code: string;
    players: {
        w?: string; // socket ID of white
        b?: string; // socket ID of black
    };
    game: GameEngine;
}

const rooms: Record<string, Room> = {};

export function createRoom(): Room {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    rooms[code] = {
        code,
        players: {},
        game: new GameEngine()
    };
    return rooms[code];
}

export function getRoom(code: string): Room | undefined {
    return rooms[code];
}

export function resetRoom(code: string): Room | undefined {
    const room = rooms[code];
    if (room) {
        room.game = new GameEngine();
    }
    return room;
}

export function deleteRoom(code: string) {
    delete rooms[code];
}
