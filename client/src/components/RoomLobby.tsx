import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Socket } from 'socket.io-client';

interface RoomLobbyProps {
  socket: Socket;
}

const RoomLobby: React.FC<RoomLobbyProps> = ({ socket }) => {
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    socket.on('room_created', ({ roomCode }) => {
      navigate(`/game/${roomCode}`);
    });

    return () => {
      socket.off('room_created');
    };
  }, [socket, navigate]);

  const handleCreateRoom = () => {
    socket.emit('create_room');
  };

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomCodeInput.trim()) {
      navigate(`/game/${roomCodeInput.trim().toUpperCase()}`);
    }
  };

  return (
    <div className="bg-[#5c4530] bg-opacity-20 p-8 rounded-xl border border-[#e8a33d] border-opacity-30 backdrop-blur-md max-w-md w-full text-center">
      <button 
        onClick={handleCreateRoom}
        className="w-full bg-[#e8a33d] hover:bg-[#d69635] text-[#242424] font-bold py-3 px-6 rounded-lg transition-colors mb-6"
      >
        Create New Game
      </button>

      <div className="flex items-center my-4">
        <div className="flex-grow border-t border-gray-600"></div>
        <span className="px-4 text-gray-400 text-sm">OR</span>
        <div className="flex-grow border-t border-gray-600"></div>
      </div>

      <form onSubmit={handleJoinRoom} className="flex gap-2">
        <input 
          type="text" 
          placeholder="Room Code" 
          value={roomCodeInput}
          onChange={(e) => setRoomCodeInput(e.target.value)}
          className="flex-grow bg-[#242424] border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-[#e8a33d] uppercase"
          maxLength={6}
        />
        <button 
          type="submit"
          className="bg-transparent border border-[#e8a33d] text-[#e8a33d] hover:bg-[#e8a33d] hover:text-[#242424] font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Join
        </button>
      </form>
    </div>
  );
};

export default RoomLobby;
