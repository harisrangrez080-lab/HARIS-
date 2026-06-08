import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const resolvedFilename = typeof __filename !== 'undefined'
  ? __filename
  : fileURLToPath(import.meta.url);

const resolvedDirname = typeof __dirname !== 'undefined'
  ? __dirname
  : path.dirname(resolvedFilename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  app.use(express.json());

  // In-memory "database"
  const registrations: any[] = [];
  const activeTokens: any[] = [];

  // API Routes
  app.get('/api/registrations', (req, res) => {
    res.json(registrations);
  });

  app.post('/api/register', (req, res) => {
    const user = req.body;
    const registration = {
      ...user,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    registrations.push(registration);
    io.emit('new_registration', registration);
    res.status(201).json(registration);
  });

  app.get('/api/tokens', (req, res) => {
    res.json(activeTokens);
  });

  app.post('/api/tokens', (req, res) => {
    const token = req.body;
    activeTokens.push(token);
    io.emit('new_token', token);
    res.status(201).json(token);
  });

  app.get('/api/queue-counts', (req, res) => {
    const counts: Record<string, number> = {};
    activeTokens.forEach(token => {
      counts[token.serviceId] = (counts[token.serviceId] || 0) + 1;
    });
    res.json(counts);
  });

  // Socket.io logic
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(resolvedDirname, 'dist')));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(resolvedDirname, 'dist', 'index.html'));
    });
  }

  const PORT = 3000;
  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
