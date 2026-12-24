QUIET ENTRY - MULTIPLAYER LOBBY SETUP

Files:
- Quiet Entry Multiplayer.html (the edited game file)
- This folder (the lobby server)

RUN LOCALLY:
1. Install Node.js (LTS) from https://nodejs.org/
2. Open a terminal in this folder.
3. Run: npm install
4. Run: npm start
5. The server runs at http://localhost:3000
6. Open Quiet Entry Multiplayer.html, select the Multiplayer tab, and enter:
   http://localhost:3000
7. Click Host private game. Friends on the same computer/network can use
   the same server address and enter the room code.

PLAY OVER THE INTERNET:
Deploy this folder as a Node web service on a host that supports persistent
WebSocket connections (for example Render). Use its HTTPS service URL in the
Multiplayer tab. Do not use localhost for friends connecting from elsewhere.

IMPORTANT LIMITATION:
This version adds the Multiplayer menu and a working 4-player room-code lobby.
It does NOT yet synchronize in-mission player movement, shooting, enemies,
doors, or objectives. Those game systems need a separate multiplayer gameplay
integration. The room lobby is not a completed co-op mode.
