const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// In-memory data storage (you can replace with a database)
let games = [
  {
    id: 1,
    title: "SteelSeries & NVidia Overlay Setup",
    sectionOne: "Instructions: To use SteelSeries, enable Sonar in General settings. Assign F7 to Master Volume Up before injection. NVidia overlay requires enabling In-Game Overlay in General settings.",
    sectionTwo: "Compatibility: Nvidia GPUs support NVidia & SteelSeries. AMD GPUs support SteelSeries only. Ensure SVM/VT-x is enabled for spoofer. Windows 10-11 supported. 16GB RAM recommended.",
    lastUpdated: new Date().toISOString()
  },
  {
    id: 2,
    title: "Delta Force / Arena Breakout Spoofer",
    sectionOne: "Requirements: Reinstall Windows with new user (delete all partitions), reinstall the game, use VPN with a normal IP.",
    sectionTwo: "Instructions: Log into the loader while connected to the VPN. This ensures spoofer works correctly. Only apply for first login.",
    lastUpdated: new Date().toISOString()
  }
];

let connectedClients = 0;

// Socket.io connection handling
io.on('connection', (socket) => {
  connectedClients++;
  console.log(`Client connected. Total clients: ${connectedClients}`);
  
  // Send current data to new client
  socket.emit('initialData', games);
  
  // Broadcast client count
  io.emit('clientCount', connectedClients);
  
  socket.on('disconnect', () => {
    connectedClients--;
    console.log(`Client disconnected. Total clients: ${connectedClients}`);
    io.emit('clientCount', connectedClients);
  });
});

// API endpoint to add/update game
app.post('/api/games', (req, res) => {
  const { title, sectionOne, sectionTwo } = req.body;
  
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }
  
  const newGame = {
    id: Date.now(),
    title,
    sectionOne,
    sectionTwo,
    lastUpdated: new Date().toISOString()
  };
  
  games.push(newGame);
  
  // Broadcast to all connected clients
  io.emit('gameAdded', newGame);
  io.emit('dataUpdated', games);
  
  res.json(newGame);
});

// API endpoint to update game
app.put('/api/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, sectionOne, sectionTwo } = req.body;
  
  const index = games.findIndex(g => g.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Game not found' });
  }
  
  games[index] = {
    ...games[index],
    title: title || games[index].title,
    sectionOne: sectionOne || games[index].sectionOne,
    sectionTwo: sectionTwo || games[index].sectionTwo,
    lastUpdated: new Date().toISOString()
  };
  
  // Broadcast to all connected clients
  io.emit('gameUpdated', games[index]);
  io.emit('dataUpdated', games);
  
  res.json(games[index]);
});

// API endpoint to delete game
app.delete('/api/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  const index = games.findIndex(g => g.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Game not found' });
  }
  
  const deletedGame = games.splice(index, 1)[0];
  
  // Broadcast to all connected clients
  io.emit('gameDeleted', id);
  io.emit('dataUpdated', games);
  
  res.json({ success: true });
});

// API endpoint to get all games
app.get('/api/games', (req, res) => {
  res.json(games);
});

// API endpoint to get connected clients count
app.get('/api/clients', (req, res) => {
  res.json({ count: connectedClients });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Real-time synchronization enabled`);
});