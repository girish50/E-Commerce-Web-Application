import express from 'express';
import cors from 'cors';
import { initDB } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import authRoutes from './routes/authRoutes.js';

// Initialize the database files and folders
initDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for the local demo application
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/auth', authRoutes);

// Base route for connectivity checks
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AURA API is running smoothly' });
});

// 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'An internal server error occurred', 
    error: err.message 
  });
});

// Start listening
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`  AURA Premium E-Commerce Backend Server       `);
  console.log(`  Running on: http://localhost:${PORT}         `);
  console.log(`===============================================`);
});
