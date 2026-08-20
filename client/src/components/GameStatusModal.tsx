import React from 'react';

interface GameStatusModalProps {
  status: {
    isCheck: boolean;
    isCheckmate: boolean;
    isStalemate: boolean;
    isDraw: boolean;
    turn: string;
  };
  onRematch: () => void;
}

const GameStatusModal: React.FC<GameStatusModalProps> = ({ status, onRematch }) => {
  let title = '';
  let subtitle = '';

  if (status.isCheckmate) {
    const winner = status.turn === 'w' ? 'Black' : 'White';
    title = 'Checkmate!';
    subtitle = `${winner} wins by checkmate.`;
  } else if (status.isStalemate) {
    title = 'Stalemate';
    subtitle = 'The game is a draw by stalemate.';
  } else if (status.isDraw) {
    title = 'Draw';
    subtitle = 'The game is a draw.';
  } else {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm">
      <div className="bg-[#242424] border border-[#e8a33d] p-8 rounded-2xl shadow-2xl flex flex-col items-center max-w-sm text-center">
        <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
        <p className="text-gray-300 mb-8">{subtitle}</p>
        
        <button 
          onClick={onRematch}
          className="bg-[#e8a33d] hover:bg-[#d69635] text-[#242424] font-bold py-3 px-8 rounded-lg transition-colors w-full"
        >
          Rematch
        </button>
      </div>
    </div>
  );
};

export default GameStatusModal;
