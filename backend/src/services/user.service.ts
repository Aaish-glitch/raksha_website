import { IUser } from '@interfaces/index.js';
import { AuthUtils } from '@utils/auth.js';
import { CommonUtils } from '@utils/common.js';
import { CacheService, cacheKeys } from '@config/redis.js';

// Abstract Database Service (will be replaced with actual DB implementation)
export class DatabaseService {
  protected cache: CacheService;

  constructor() {
    this.cache = new CacheService();
  }

  // This will be replaced with actual database implementation
  protected async executeQuery(query: string, params: any[]): Promise<any> {
    // Placeholder for database execution
    throw new Error('Database connection not implemented');
  }
}

export class UserService extends DatabaseService {
  private readonly usersById = new Map<string, IUser>();
  private readonly usersByEmail = new Map<string, IUser>();

  async registerUser(
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ): Promise<IUser> {
    // Validate email format
    if (!CommonUtils.isValidEmail(email)) {
      throw new Error('Invalid email format');
    }

    // Hash password
    const hashedPassword = await AuthUtils.hashPassword(password);

    // Create user object
    const user: IUser = {
      id: CommonUtils.generateId(),
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: 'user',
      isActive: true,
      emailVerified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Persist the user in a Redis-backed store and keep a local fallback for dev.
    this.usersById.set(user.id, user);
    this.usersByEmail.set(user.email.toLowerCase(), user);

    // Cache the user under both ID and email keys (persistent in Redis)
    await this.cache.set(cacheKeys.USER(user.id), user, 0);
    await this.cache.set(cacheKeys.USER_BY_EMAIL(user.email), user, 0);

    return user;
  }

  async getUserById(id: string): Promise<IUser | null> {
    let user = await this.cache.get<IUser>(cacheKeys.USER(id));

    if (!user) {
      user = this.usersById.get(id) || null;
      if (user) {
        await this.cache.set(cacheKeys.USER(id), user, 0);
      }
    }

    return user || null;
  }

  async getUserByEmail(email: string): Promise<IUser | null> {
    const normalizedEmail = email.toLowerCase();
    let user = await this.cache.get<IUser>(cacheKeys.USER_BY_EMAIL(normalizedEmail));

    if (!user) {
      user = this.usersByEmail.get(normalizedEmail) || null;
      if (user) {
        await this.cache.set(cacheKeys.USER(user.id), user, 0);
        await this.cache.set(cacheKeys.USER_BY_EMAIL(normalizedEmail), user, 0);
      }
    }

    return user || null;
  }

  async updateUser(id: string, updates: Partial<IUser>): Promise<IUser | null> {
    const user = await this.getUserById(id);

    if (!user) {
      return null;
    }

    const updated = { ...user, ...updates, updatedAt: new Date() };

    // Update in database
    // await this.executeQuery('UPDATE users SET ... WHERE id = ?', [id, ...])

    this.usersById.set(id, updated);
    this.usersByEmail.set(updated.email.toLowerCase(), updated);

    // Invalidate and repopulate cache
    await this.cache.delete(cacheKeys.USER(id));
    await this.cache.delete(cacheKeys.USER_BY_EMAIL(updated.email));
    await this.cache.set(cacheKeys.USER(id), updated, 0);
    await this.cache.set(cacheKeys.USER_BY_EMAIL(updated.email), updated, 0);

    return updated;
  }

  async loginUser(email: string, password: string): Promise<IUser | null> {
    const user = await this.getUserByEmail(email);

    if (!user) {
      return null;
    }

    const isPasswordValid = await AuthUtils.comparePassword(password, user.password);

    if (!isPasswordValid) {
      return null;
    }

    return user;
  }
}
