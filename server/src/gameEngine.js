"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameEngine = void 0;
const chess_js_1 = require("chess.js");
class GameEngine {
    constructor(fen) {
        this.chess = new chess_js_1.Chess(fen);
    }
    getFen() {
        return this.chess.fen();
    }
    getTurn() {
        return this.chess.turn();
    }
    move(from, to, promotion) {
        try {
            const result = this.chess.move({ from, to, promotion });
            return result;
        }
        catch (e) {
            return null; // Illegal move
        }
    }
    getStatus() {
        return {
            isCheck: this.chess.isCheck(),
            isCheckmate: this.chess.isCheckmate(),
            isStalemate: this.chess.isStalemate(),
            isDraw: this.chess.isDraw() || this.chess.isThreefoldRepetition() || this.chess.isInsufficientMaterial(),
            turn: this.chess.turn(),
            moveHistory: this.chess.history()
        };
    }
}
exports.GameEngine = GameEngine;
