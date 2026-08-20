# Nexus Chess

A full-stack, real-time, 2-player online chess web app.

## Tech Stack
*   **Frontend**: React (Vite) + TypeScript + Tailwind CSS
*   **Chess Logic**: `chess.js` (rules, legal moves, checkmate detection)
*   **Real-time Layer**: Socket.IO (Node.js + Express)

## Features
*   Room creation and sharing via code.
*   Server-authoritative state for security against forged requests.
*   Full chess rules enforcement (check, checkmate, stalemate, draws).
*   Futuristic Black & Brown theme with geometric SVG pieces.
*   Real-time turn synchronization and connection resilience.
*   Move history and status tracking.

## Setup & Running Locally

1.  **Clone the repository**
2.  **Server Setup**
    ```bash
    cd server
    npm install
    npm start
    ```
    The server will run on `http://localhost:3001`.

3.  **Client Setup**
    ```bash
    cd client
    npm install
    npm run dev
    ```
    The client will be available at `http://localhost:5173`.

## Future Improvements
*   Replace in-memory room store with Redis for production scalability.
*   Add chess clock (timers).
