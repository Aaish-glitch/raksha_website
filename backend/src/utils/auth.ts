import jwt, { SignOptions } from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import { config } from '@config/index.js';
import { IJWTPayload } from '@interfaces/index.js';

export class AuthUtils {
  static generateToken(payload: IJWTPayload): string {
    // 1. Ensure the secret is a strict string
    const secret = config.jwt.secret as string;

    // 2. Cast the expiration to the specialized type required by jsonwebtoken
    const expiresIn = config.jwt.expiresIn as SignOptions['expiresIn'];

    return jwt.sign(payload, secret, { expiresIn });
  }

  static verifyToken(token: string): IJWTPayload {
    return jwt.verify(token, config.jwt.secret) as IJWTPayload;
  }

  static async hashPassword(password: string): Promise<string> {
    const salt = await bcryptjs.genSalt(10);
    return bcryptjs.hash(password, salt);
  }

  static async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcryptjs.compare(password, hash);
  }

  static getTokenFromHeader(authHeader?: string): string | null {
    if (!authHeader) return null;
    const parts = authHeader.split(' ');
    return parts.length === 2 && parts[0] === 'Bearer' ? parts[1] : null;
  }
}
