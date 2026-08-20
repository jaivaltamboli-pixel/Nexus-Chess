import React from 'react';

interface PieceProps {
  type: string;
  color: 'w' | 'b';
}

const Piece: React.FC<PieceProps> = ({ type, color }) => {
  const isWhite = color === 'w';
  
  // Futuristic geometric SVG pieces
  const getPieceSvg = () => {
    const stroke = isWhite ? '#ffffff' : '#111111';
    const fill = isWhite ? 'none' : '#111111';
    const strokeWidth = '3';
    
    switch (type) {
      case 'p':
        return (
          <svg viewBox="0 0 45 45" className="w-full h-full p-2 drop-shadow-md">
            <polygon points="22.5,10 12.5,35 32.5,35" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round"/>
          </svg>
        );
      case 'r':
        return (
          <svg viewBox="0 0 45 45" className="w-full h-full p-2 drop-shadow-md">
            <rect x="12" y="10" width="21" height="25" fill={fill} stroke={stroke} strokeWidth={strokeWidth} rx="2" />
            <rect x="10" y="35" width="25" height="4" fill={fill} stroke={stroke} strokeWidth={strokeWidth} rx="1" />
            <polygon points="12,10 12,5 17,5 17,10" fill={fill} stroke={stroke} strokeWidth={strokeWidth}/>
            <polygon points="20,10 20,5 25,5 25,10" fill={fill} stroke={stroke} strokeWidth={strokeWidth}/>
            <polygon points="28,10 28,5 33,5 33,10" fill={fill} stroke={stroke} strokeWidth={strokeWidth}/>
          </svg>
        );
      case 'n':
        return (
          <svg viewBox="0 0 45 45" className="w-full h-full p-2 drop-shadow-md">
             <polygon points="15,35 30,35 35,15 25,10 15,20" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round"/>
          </svg>
        );
      case 'b':
        return (
          <svg viewBox="0 0 45 45" className="w-full h-full p-2 drop-shadow-md">
             <polygon points="22.5,5 12.5,22.5 22.5,35 32.5,22.5" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round"/>
             <circle cx="22.5" cy="22.5" r="3" fill={stroke} />
          </svg>
        );
      case 'q':
        return (
          <svg viewBox="0 0 45 45" className="w-full h-full p-2 drop-shadow-md">
             <polygon points="10,35 35,35 40,15 30,25 22.5,5 15,25 5,15" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round"/>
          </svg>
        );
      case 'k':
        return (
          <svg viewBox="0 0 45 45" className="w-full h-full p-2 drop-shadow-md">
             <rect x="10" y="35" width="25" height="5" fill={fill} stroke={stroke} strokeWidth={strokeWidth} rx="1" />
             <polygon points="12.5,35 32.5,35 22.5,15" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round"/>
             <line x1="22.5" y1="5" x2="22.5" y2="15" stroke={stroke} strokeWidth={strokeWidth} />
             <line x1="17.5" y1="10" x2="27.5" y2="10" stroke={stroke} strokeWidth={strokeWidth} />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center relative z-20 transition-transform duration-200">
       {getPieceSvg()}
    </div>
  );
};

export default Piece;
