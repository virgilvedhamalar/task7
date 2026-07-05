import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load configurations and routes
import { connectDB } from './config/db.js';
import projectRoutes from './routes/projectRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import errorHandler from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

// Resolve paths for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Database Connection (Mongoose with Fallback)
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// REST API Endpoints
app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);

// Serve Static Frontend Assets (HTML5, CSS3, Vanilla JS)
const clientPath = path.join(process.cwd(), 'portfolio', 'client');
app.use(express.static(clientPath));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date() });
});

// SPA routing - send user's HTML for unknown paths (optional, keeps routes elegant)
app.get('*', (req, res, next) => {
  // If the request is for an API route, let it pass to error handlers
  if (req.url.startsWith('/api/')) {
    return next();
  }
  res.sendFile(path.join(clientPath, 'index.html'));
});

// Error Handling Middleware
app.use(errorHandler);

// Listen
app.listen(PORT, '0.0.0.0', () => {
  console.log(`=========================================`);
  console.log(`Server successfully started!`);
  console.log(`Running on: http://localhost:${PORT}`);
  console.log(`Serving client assets from: ${clientPath}`);
  console.log(`=========================================`);
});

export default app;
