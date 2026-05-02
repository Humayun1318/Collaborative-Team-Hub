// Express App Configuration
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middleware/errorHandler.js';

// Import routes
import authRouter from './modules/auth/route.js';
import workspaceRouter from './modules/workspace/route.js';
import goalRouter from './modules/goal/route.js';
import actionItemRouter from './modules/actionItem/route.js';
import announcementRouter from './modules/announcement/route.js';
import analyticsRouter from './modules/analytics/route.js';

export function createApp(): Application {
  const app = express();

  // Security middleware
  app.use(helmet());

  // CORS configuration
  app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  }));

  // Body parsing middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
    });
  });

  // API Routes
  app.use('/api/auth', authRouter);
  app.use('/api/workspaces', workspaceRouter);
  app.use('/api/goals', goalRouter);
  app.use('/api/action-items', actionItemRouter);
  app.use('/api/announcements', announcementRouter);
  app.use('/api/analytics', analyticsRouter);

  // 404 handler for undefined routes
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: `Route ${req.method} ${req.originalUrl} not found`,
    });
  });

  // Global error handler
  app.use(errorHandler);

  return app;
}

export default createApp();