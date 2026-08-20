import React, { useState, useEffect } from 'react';
import { Socket } from 'socket.io-client';
import { useParams, useNavigate } from 'react-router-dom';
import { Chess, Move } from 'chess.js';
import type { Square as ChessSquare } from 'chess.js';
import Square from './Square';
import Piece from './Piece';
import MoveHistory from './MoveHistory';
import GameStatusModal from './GameStatusModal';

interface BoardProps {
  socket: Socket;
}

const Board: React.FC<BoardProps> = ({ socket }) => {
  const { roomCode } = useParams<{ roomCode: string }>();
  const navigate = useNavigate();
  
  const [chess] = useState(new Chess());
  const [boardFen, setBoardFen] = useState(chess.fen());
  const [myColor, setMyColor] = useState<'w' | 'b' | null>(null);
  const [selectedSquare, setSelectedSquare] = useState<ChessSquare | null>(null);
  const [legalMoves, setLegalMoves] = useState<Move[]>([]);
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [status, setStatus] = useState({
    isCheck: false,
    isCheckmate: false,
    isStalemate: false,
    isDraw: false,
    turn: 'w'
  });
  const [isOpponentDisconnected, setIsOpponentDisconnected] = useState(false);

  useEffect(() => {
    if (!roomCode) return;
    
    socket.emit('join_room', { roomCode });

    const handleRoomJoined = ({ color, fen, moveHistory: history }: any) => {
      setMyColor(color);
      chess.load(fen);
      setBoardFen(fen);
      setMoveHistory(history);
      updateStatus();
    };

    const handleRoomError = ({ message }: { message: string }) => {
      alert(message);
      navigate('/');
    };

    const handleMoveMade = ({ fen, isCheck, isCheckmate, isStalemate, isDraw, turn }: any) => {
      chess.load(fen);
      setBoardFen(fen);
      setMoveHistory(chess.history());
      setStatus({ isCheck, isCheckmate, isStalemate, isDraw, turn });
    };

    const handleOpponentDisconnected = () => {
      setIsOpponentDisconnected(true);
    };

    const handleOpponentReconnected = () => {
      setIsOpponentDisconnected(false);
    };

    const handleGameReset = ({ fen }: any) => {
      chess.load(fen);
      setBoardFen(fen);
      setMoveHistory([]);
      updateStatus();
      setSelectedSquare(null);
      setLegalMoves([]);
    };

    socket.on('room_joined', handleRoomJoined);
    socket.on('room_error', handleRoomError);
    socket.on('move_made', handleMoveMade);
    socket.on('opponent_disconnected', handleOpponentDisconnected);
    socket.on('opponent_reconnected', handleOpponentReconnected);
    socket.on('game_reset', handleGameReset);

    return () => {
      socket.off('room_joined', handleRoomJoined);
      socket.off('room_error', handleRoomError);
      socket.off('move_made', handleMoveMade);
      socket.off('opponent_disconnected', handleOpponentDisconnected);
      socket.off('opponent_reconnected', handleOpponentReconnected);
      socket.off('game_reset', handleGameReset);
    };
  }, [socket, roomCode, navigate, chess]);

  const updateStatus = () => {
    setStatus({
      isCheck: chess.isCheck(),
      isCheckmate: chess.isCheckmate(),
      isStalemate: chess.isStalemate(),
      isDraw: chess.isDraw() || chess.isThreefoldRepetition() || chess.isInsufficientMaterial(),
      turn: chess.turn()
    });
  };

  const handleSquareClick = (square: ChessSquare) => {
    if (myColor !== chess.turn() || status.isCheckmate || status.isDraw || status.isStalemate) {
      return; // Not my turn or game over
    }

    if (selectedSquare) {
      const move = legalMoves.find(m => m.to === square);
      if (move) {
        // Attempt to move
        try {
          chess.move({ from: selectedSquare, to: square, promotion: 'q' });
          setBoardFen(chess.fen());
          socket.emit('make_move', { roomCode, from: selectedSquare, to: square, promotion: 'q' });
          setSelectedSquare(null);
          setLegalMoves([]);
          setMoveHistory(chess.history());
          updateStatus();
        } catch (e) {
          // Invalid move caught locally
        }
      } else {
        // Clicked another piece of mine?
        const piece = chess.get(square);
        if (piece && piece.color === myColor) {
          setSelectedSquare(square);
          setLegalMoves(chess.moves({ square, verbose: true }) as Move[]);
        } else {
          setSelectedSquare(null);
          setLegalMoves([]);
        }
      }
    } else {
      const piece = chess.get(square);
      if (piece && piece.color === myColor) {
        setSelectedSquare(square);
        setLegalMoves(chess.moves({ square, verbose: true }) as Move[]);
      }
    }
  };

  const requestRematch = () => {
    socket.emit('rematch_requested', { roomCode });
  };

  const renderBoard = () => {
    const board = chess.board();
    // If playing as black, reverse the rows and cols for rendering
    const rows = myColor === 'b' ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const cols = myColor === 'b' ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

    return (
      <div className="grid grid-cols-8 grid-rows-8 w-full max-w-[600px] aspect-square border-4 border-[#5c4530] rounded-sm shadow-2xl relative">
        {rows.map((row) => (
          cols.map((col) => {
            const squareRef = `${files[col]}${ranks[row]}` as ChessSquare;
            const piece = board[row][col];
            const isLight = (row + col) % 2 === 0;
            const isSelected = selectedSquare === squareRef;
            const isLegalMove = legalMoves.some(m => m.to === squareRef);
            const isKingInCheck = status.isCheck && piece?.type === 'k' && piece?.color === chess.turn();

            return (
              <Square
                key={squareRef}
                isLight={isLight}
                isSelected={isSelected}
                isLegalMove={isLegalMove}
                isCheck={isKingInCheck}
                onClick={() => handleSquareClick(squareRef)}
              >
                {piece && <Piece type={piece.type} color={piece.color} />}
              </Square>
            );
          })
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl items-start justify-center">
      <div className="w-full md:w-2/3 flex flex-col items-center">
        <div className="w-full flex justify-between items-center mb-4 px-2">
          <span className="text-xl font-bold font-sans">Room: <span className="text-[#e8a33d] uppercase">{roomCode}</span></span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">
              Playing as: {myColor === 'w' ? 'White' : myColor === 'b' ? 'Black' : 'Spectator'}
            </span>
          </div>
        </div>
        
        {isOpponentDisconnected && (
          <div className="bg-red-500 bg-opacity-20 text-red-300 px-4 py-2 rounded-lg mb-4 w-full text-center border border-red-500 border-opacity-50">
            Opponent disconnected. Waiting for reconnection...
          </div>
        )}

        {renderBoard()}
      </div>

      <div className="w-full md:w-1/3 bg-[#5c4530] bg-opacity-20 rounded-xl border border-[#e8a33d] border-opacity-30 backdrop-blur-md overflow-hidden flex flex-col h-[600px]">
        <div className="p-4 border-b border-[#e8a33d] border-opacity-30">
          <h2 className="text-xl font-bold">Turn Status</h2>
          <div className={`mt-2 py-2 px-4 rounded font-bold text-center ${status.turn === 'w' ? 'bg-white text-[#242424]' : 'bg-[#242424] text-white border border-gray-600'}`}>
            {status.turn === 'w' ? "White's Turn" : "Black's Turn"}
          </div>
          {status.isCheck && !status.isCheckmate && (
             <div className="mt-2 text-[#e8a33d] font-bold text-center animate-pulse">
               Check!
             </div>
          )}
        </div>
        <MoveHistory history={moveHistory} />
      </div>

      {(status.isCheckmate || status.isStalemate || status.isDraw) && (
        <GameStatusModal 
          status={status} 
          onRematch={requestRematch} 
        />
      )}
    </div>
  );
};

export default Board;
