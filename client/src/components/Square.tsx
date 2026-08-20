import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface SquareProps {
  isLight: boolean;
  isSelected: boolean;
  isLegalMove: boolean;
  isCheck: boolean;
  onClick: () => void;
  children?: React.ReactNode;
}

const Square: React.FC<SquareProps> = ({ isLight, isSelected, isLegalMove, isCheck, onClick, children }) => {
  return (
    <div 
      onClick={onClick}
      className={twMerge(clsx(
        "relative flex items-center justify-center w-full h-full cursor-pointer transition-colors duration-200",
        isLight ? "bg-[#6b4f35]" : "bg-[#5c4530]",
        isSelected && "after:absolute after:inset-0 after:bg-[#e8a33d] after:bg-opacity-40",
        isCheck && "bg-red-500 bg-opacity-70 shadow-[inset_0_0_15px_rgba(255,0,0,0.8)]",
      ))}
    >
      {children}
      {isLegalMove && (
        <div className="absolute w-1/3 h-1/3 bg-[#3ddce8] rounded-full opacity-60 pointer-events-none z-10" />
      )}
    </div>
  );
};

export default Square;
