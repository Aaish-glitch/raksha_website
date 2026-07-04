import { Request, Response, NextFunction } from 'express';
import { AppError, sendError } from '@utils/response.js';
import { AuthUtils } from '@utils/auth.js';
import { IJWTPayload } from '@interfaces/index.js';

declare global {
  namespace Express {
    interface Request {
      user?: IJWTPayload;
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const token = AuthUtils.getTokenFromHeader(req.headers.authorization);

    if (!token) {
      sendError(res, 401, 'No token provided');
      return;
    }

    const decoded = AuthUtils.verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    sendError(res, 401, 'Invalid or expired token');
  }
};

export const adminMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (!req.user) {
    sendError(res, 401, 'Authentication required');
    return;
  }

  if (req.user.role !== 'admin') {
    sendError(res, 403, 'Admin access required');
    return;
  }

  next();
};

export const optionalAuthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const token = AuthUtils.getTokenFromHeader(req.headers.authorization);
    if (token) {
      const decoded = AuthUtils.verifyToken(token);
      req.user = decoded;
    }
  } catch (error) {
    // Continue without authentication
  }
  next();
};
