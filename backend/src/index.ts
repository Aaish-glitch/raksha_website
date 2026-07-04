import AppFactory from './app.js';
import { config } from './config/index.js';
import logger from './config/logger.js';
import { RedisCache } from './config/redis.js';
import { UserService } from './services/user.service.js';

async function main() {
  try {
    // Initialize Redis
    RedisCache.getInstance();

    // Ensure admin user exists (dev convenience)
    const userService = new UserService();
    const adminEmail = config.admin.email;
    const existingAdmin = await userService.getUserByEmail(adminEmail);
    if (!existingAdmin) {
      const admin = await userService.registerUser(adminEmail, config.admin.password, 'Admin', 'User');
      await userService.updateUser(admin.id, { role: 'admin' });
      logger.info(`Created admin user: ${adminEmail}`);
    }

    // Create and start app
    const appFactory = new AppFactory();
    appFactory.start();

    // Graceful shutdown
    process.on('SIGTERM', async () => {
      logger.info('SIGTERM signal received: closing HTTP server');
      await RedisCache.disconnect();
      process.exit(0);
    });

    process.on('SIGINT', async () => {
      logger.info('SIGINT signal received: closing HTTP server');
      await RedisCache.disconnect();
      process.exit(0);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

main();
