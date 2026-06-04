import express, { type Express } from 'express';
import { getConfig, validateEnv } from './config/env';
import { getLogger, initializeLogger } from './config/logger';
import { initializeDatabase, getDatabase } from './config/database';
import { loggerMiddleware } from './middleware/logger';
import { setupErrorHandler } from './middleware/errorHandler';
import { setupRoutes } from './routes/index';
import { initializeEmailClient } from './utils/email/emailClient';
import { databaseMiddleware } from './middleware/database';
import { paramNormalizer } from './middleware/paramNormalizer';



export function createApp(): Express {
  const app = express();
  const config = getConfig();
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', config.CORS_ORIGIN);
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Access-Control-Allow-Credentials', 'true');

    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }

    next();
  });
  // ✅ Add logger middleware early
  app.use(loggerMiddleware)

  app.use(express.json());
  app.use(paramNormalizer);
  app.use(express.urlencoded({ extended: true }));
  app.use(databaseMiddleware);

  app.get('/health', (_req, res) => {
    console.log('✅ Health hit');
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });
  // Routes
  setupRoutes(app);

  // Error handler (must be last)
  setupErrorHandler(app);

  return app;
}

export async function startServer(): Promise<void> {
  try {
    validateEnv();
    const config = getConfig();

    initializeLogger();
    const logger = getLogger();
    logger.info('Logger initialized');

    initializeEmailClient();
    logger.info('Email initialized');
    await initializeDatabase();
    logger.info('Database connected');

    const db = getDatabase();
    await db.execute('SELECT 1');
    logger.info('Database health check passed');

    const app = createApp();
    const server = app.listen(config.PORT, () => {
      logger.info(`Server running on port ${config.PORT}`);
    });

    server.on('error', (err) => {
      logger.error('Server error:', err);
      process.exit(1);
    });
  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }

}

// "dev": "ts-node-dev --respawn --transpile-only -r dotenv/config src/index",