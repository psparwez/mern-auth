import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB, disconnectDB } from './config/mongoose';
import { APP_ORIGIN, NODE_ENV, PORT } from './constants/env';
import cookieParser from 'cookie-parser';
import errorHandler from './middleware/errorHandler';
import { OK } from './constants/http';
import authRoutes from './routes/auth.route';
import userRoutes from './routes/user.route';
import authenticate from './middleware/authenticate';
import sessionRoutes from './routes/session.route';

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: APP_ORIGIN,
    credentials: true,
  })
);
app.use(cookieParser());

const Main = async () => {
  try {
    await connectDB();

    //  Routes
    app.use('/api/auth', authRoutes);

    // protected routes
    app.use('/api/user', authenticate, userRoutes);
    app.use('/api/sessions', authenticate, sessionRoutes);
    // Error hanlder
    app.use(errorHandler);

    const server = app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT} in ${NODE_ENV} environment.`);
    });

    // health check
    app.get('/api/health', (req, res) => {
      res.status(OK).json({
        status: 'OK',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        message: 'Service is healthy',
      });
    });

    // Graceful shutdown
    const shutdown = async (signal: string) => {
      console.log(`\n Received ${signal}, shutting down gracefully...`);
      await disconnectDB();
      server.close(() => {
        console.log('👋 Server closed');
        process.exit(0);
      });
    };

    ['SIGINT', 'SIGTERM'].forEach((signal) => {
      process.on(signal, () => shutdown(signal));
    });
  } catch (err) {
    console.error('Failed to start server:', (err as Error).message);
    process.exit(1);
  }
};

Main();
