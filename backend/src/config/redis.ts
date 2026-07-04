import Redis from 'ioredis';
import { config } from './index.js';

export class RedisCache {
  private static instance: Redis;

  static getInstance(): Redis {
    if (!this.instance) {
      this.instance = new Redis({
        host: config.redis.host,
        port: config.redis.port,
        password: config.redis.password,
        retryStrategy: (times) => {
          const delay = Math.min(times * 50, 2000);
          return delay;
        },
        enableReadyCheck: false,
        enableOfflineQueue: false,
      });

      this.instance.on('error', (err) => {
        console.error('Redis connection error:', err);
      });

      this.instance.on('connect', () => {
        console.log('Redis connected');
      });
    }

    return this.instance;
  }

  static async disconnect(): Promise<void> {
    if (this.instance) {
      await this.instance.quit();
    }
  }
}

export const cacheKeys = {
  USER: (id: string) => `user:${id}`,
  USER_BY_EMAIL: (email: string) => `user:email:${email.toLowerCase()}`,
  PRODUCT: (id: string) => `product:${id}`,
  PRODUCTS_LIST: (page: number, limit: number) => `products:list:${page}:${limit}`,
  ALL_PRODUCTS: 'products:all',
  ORDER: (id: string) => `order:${id}`,
  USER_ORDERS: (userId: string) => `user:orders:${userId}`,
  INVENTORY: (productId: string) => `inventory:${productId}`,
};

export class CacheService {
  private readonly redis: Redis;

  constructor() {
    this.redis = RedisCache.getInstance();
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await this.redis.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set<T>(key: string, value: T, expirySeconds = 3600): Promise<void> {
    try {
      if (expirySeconds > 0) {
        await this.redis.setex(key, expirySeconds, JSON.stringify(value));
      } else {
        await this.redis.set(key, JSON.stringify(value));
      }
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  async rpush(key: string, value: any): Promise<void> {
    try {
      await this.redis.rpush(key, JSON.stringify(value));
    } catch (error) {
      console.error('Cache rpush error:', error);
    }
  }

  async lrange<T>(key: string, start = 0, end = -1): Promise<T[]> {
    try {
      const items = await this.redis.lrange(key, start, end);
      return items.map((i: string) => JSON.parse(i));
    } catch (error) {
      console.error('Cache lrange error:', error);
      return [];
    }
  }

  async llen(key: string): Promise<number> {
    try {
      const n = await this.redis.llen(key);
      return n;
    } catch (error) {
      console.error('Cache llen error:', error);
      return 0;
    }
  }

  async delete(key: string): Promise<void> {
    try {
      await this.redis.del(key);
    } catch (error) {
      console.error('Cache delete error:', error);
    }
  }

  async invalidatePattern(pattern: string): Promise<void> {
    try {
      const keys = await this.redis.keys(pattern);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
    } catch (error) {
      console.error('Cache invalidate pattern error:', error);
    }
  }
}
