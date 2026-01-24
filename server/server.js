import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import sequelize, { testConnection } from './config/database.js';
import { User, Campaign, Business } from './models/index.js';
import { errorHandler } from './middleware/auth.js';
import authRoutes from './routes/authRoutes.js';
import campaignRoutes from './routes/campaignRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import commentRoutes from './routes/commentRoutes.js';
import reactionRoutes from './routes/reactionRoutes.js';
import postRoutes from './routes/postRoutes.js';
import followRoutes from './routes/followRoutes.js';
import newsRoutes from './routes/newsRoutes.js';
import videoRoutes from './routes/videoRoutes.js';
import businessRoutes from './routes/businessRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required before starting the server');
}

// CORS configuration to accept requests from multiple origins
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://192.168.1.123:3000',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
app.set('trust proxy', 1); // allow rate limiters behind proxies
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Rate limiting: stricter on auth, general limit for rest of API
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many auth attempts. Please try again later.' },
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api', apiLimiter);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/reactions', reactionRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/follows', followRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/businesses', businessRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

app.use(errorHandler);

const startServer = async () => {
  try {
    await testConnection();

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
      console.log('   GET    /api/businesses       - Get all businesses (requires auth)');
      console.log('   GET    /api/businesses/:id   - Get single business (requires auth)');
      console.log('   POST   /api/businesses       - Create business (requires auth)');
      console.log('   PUT    /api/businesses/:id   - Update business (owner/admin)');
      console.log('   DELETE /api/businesses/:id   - Delete business (admin)');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;