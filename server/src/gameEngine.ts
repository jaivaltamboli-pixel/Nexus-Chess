import { Chess } from 'chess.js';

export class GameEngine {
    private chess: Chess;

    constructor(fen?: string) {
        this.chess = new Chess(fen);
    }

    public getFen(): string {
        return this.chess.fen();
    }

    public getTurn(): 'w' | 'b' {
        return this.chess.turn();
    }

    public move(from: string, to: string, promotion?: string): any {
        try {
            const result = this.chess.move({ from, to, promotion });
            return result;
        } catch (e) {
            return null; // Illegal move
        }
    }

    public getStatus() {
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
