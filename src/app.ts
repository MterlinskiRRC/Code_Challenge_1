import express from 'express';
import { players, calculatePerformanceRating } from './services/playerService'; 

const app = express();
app.use(express.json());


//Healthcheck Endpoint
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

//Get ALL the players endpoint

app.get('/players', (_req, res) => {
  res.json(players);
});


// Retrieve one player by ID number

app.get('/players/:id', (req, res) => {
  const id = Number(req.params.id);
  const player = players.find(p => p.id === id);

  if (!player) {
    res.status(404).json({ message: 'Player not found' });
  } else {
    res.json(player);
  }
});



export default app;

1111// Calculate performance rating for a player by ID