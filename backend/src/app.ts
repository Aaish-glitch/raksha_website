import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { config } from './config/index.js';
import logger from './config/logger.js';
import { requestLogger, corsMiddleware } from './middleware/common.js';
import { errorHandler, notFoundHandler } from './middleware/error.js';
import { optionalAuthMiddleware } from './middleware/auth.js';

// Import routes
import userRoutes from './routes/user.routes.js';
import productRoutes from './routes/product.routes.js';
import orderRoutes from './routes/order.routes.js';
import adminRoutes from './routes/admin.routes.js';

export class AppFactory {
  private app: Express;

  constructor() {
    this.app = express();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  private setupMiddleware(): void {
    // Request logging
    this.app.use(requestLogger);

    // CORS
    this.app.use(cors());
    this.app.use(corsMiddleware);

    // Body parsing
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ limit: '10mb', extended: true }));

    // Rate limiting
    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // limit each IP to 100 requests per windowMs
      message: 'Too many requests from this IP, please try again later.',
    });

    // Apply rate limiting to API routes
    this.app.use('/api/', limiter);

    // Optional authentication (for routes that work both with and without auth)
    this.app.use(optionalAuthMiddleware);

    // Health check
    this.app.get('/health', (req: Request, res: Response) => {
      res.json({ status: 'OK', timestamp: new Date() });
    });

    // API version check
    this.app.get('/api/v1', (req: Request, res: Response) => {
      res.json({
        version: '1.0.0',
        name: 'Fashion E-Commerce API',
        environment: config.app.env,
      });
    });
  }

  private setupRoutes(): void {
    const apiV1 = '/api/v1';

    // User routes
    this.app.use(`${apiV1}/users`, userRoutes);

    // Product routes
    this.app.use(`${apiV1}/products`, productRoutes);

    // Order routes
    this.app.use(`${apiV1}/orders`, orderRoutes);

    // Admin routes
    this.app.use(`${apiV1}/admin`, adminRoutes);
  }

  private setupErrorHandling(): void {
    // 404 handler
    this.app.use(notFoundHandler);

    // Global error handler
    this.app.use(errorHandler);
  }

  public getApp(): Express {
    return this.app;
  }

  public start(): void {
    this.app.listen(config.app.port, () => {
      logger.info(`Server is running on port ${config.app.port}`);
      logger.info(`Environment: ${config.app.env}`);
    });
  }
}

export default AppFactory;
