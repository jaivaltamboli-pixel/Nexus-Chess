import React, { useRef, useEffect } from 'react';

interface MoveHistoryProps {
  history: string[];
}

const MoveHistory: React.FC<MoveHistoryProps> = ({ history }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const pairs = [];
  for (let i = 0; i < history.length; i += 2) {
    pairs.push({
      w: history[i],
      b: history[i + 1] || ''
    });
  }

  return (
    <div className="flex-grow overflow-y-auto p-4 flex flex-col font-mono text-sm" ref={scrollRef}>
      <table className="w-full text-left border-collapse">
        <tbody>
          {pairs.map((pair, index) => (
            <tr key={index} className="border-b border-gray-700 hover:bg-[#6b4f35] hover:bg-opacity-30">
              <td className="py-2 px-2 text-gray-400 w-12">{index + 1}.</td>
              <td className="py-2 px-2 font-bold text-white">{pair.w}</td>
              <td className="py-2 px-2 font-bold text-gray-300">{pair.b}</td>
            </tr>
          ))}
          {history.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center text-gray-500 py-4 italic">No moves yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MoveHistory;
