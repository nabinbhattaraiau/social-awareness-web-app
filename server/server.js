/**
 * Main Server File
 * Express server setup with routes and middleware
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize, { testConnection } from './config/database.js';
import { User, Campaign } from './models/index.js';
import { errorHandler } from './middleware/auth.js';
import authRoutes from './routes/authRoutes.js';
import campaignRoutes from './routes/campaignRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import commentRoutes from './routes/commentRoutes.js';
import reactionRoutes from './routes/reactionRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

/**
 * Middleware
 */
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Health check route
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

/**
 * API Routes
 */
app.use('/api/auth', authRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/reactions', reactionRoutes);
app.use('/api/admin', adminRoutes);

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

/**
 * Error handling middleware
 */
app.use(errorHandler);

/**
 * Initialize database and start server
 */
const startServer = async () => {
  try {
    // Test database connection
    await testConnection();

    // Sync models with database
    // Use { force: true } to drop tables during development
    // Use { alter: true } for safer migrations in production
    await sequelize.sync({ alter: true });
    console.log('✓ Database models synchronized');

    // Start server
    app.listen(PORT, () => {
      console.log(`\n✓ Server running on port ${PORT}`);
      console.log(`✓ Client URL: ${process.env.CLIENT_URL}`);
      console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log('\n📝 API Endpoints:');
      console.log('   POST   /api/auth/register    - Register new user');
      console.log('   POST   /api/auth/login       - Login user');
      console.log('   GET    /api/auth/profile     - Get user profile (requires auth)');
      console.log('   GET    /api/campaigns        - Get all campaigns (requires auth)');
      console.log('   GET    /api/campaigns/:id    - Get single campaign (requires auth)');
      console.log('   POST   /api/campaigns        - Create campaign (requires auth)');
      console.log('   PUT    /api/campaigns/:id    - Update campaign (requires auth)');
      console.log('   DELETE /api/campaigns/:id    - Delete campaign (requires auth)');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

export default app;
