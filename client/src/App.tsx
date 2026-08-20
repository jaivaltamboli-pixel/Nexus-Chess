import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import RoomLobby from './components/RoomLobby';
import Board from './components/Board';
import { useSocket } from './hooks/useSocket';

const App = () => {
  const socket = useSocket();

  return (
    <Router basename="/Nexus-Chess">
      <div className="min-h-screen bg-[#242424] text-white font-sans flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold mb-8 text-[#e8a33d]">Nexus Chess</h1>
        <Routes>
          <Route path="/" element={<RoomLobby socket={socket} />} />
          <Route path="/game/:roomCode" element={<Board socket={socket} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
