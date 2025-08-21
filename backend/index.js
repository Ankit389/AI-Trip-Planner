const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const placesRoutes = require('./routes/places');
const authRoutes = require('./routes/auth');
const tripPlanRoutes = require('./routes/tripPlans');
const { testConnection } = require('./config/database');
const { initDatabase } = require('./config/initDatabase');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/places', placesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/trip-plans', tripPlanRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    message: 'AI Trip Planner Backend is running!',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(statusCode).json({
    error: true,
    message: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Initialize database and start server
const startServer = async () => {
  try {
    // Test database connection
    await testConnection();
    
    // Initialize database (create tables and sample data)
    await initDatabase();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 AI Trip Planner Backend running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log(`🗺️  Places API: http://localhost:${PORT}/api/places`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
    
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app; 