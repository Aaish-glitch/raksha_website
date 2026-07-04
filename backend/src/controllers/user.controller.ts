import { Request, Response } from 'express';
import { UserService } from '@services/user.service.js';
import { AuthUtils } from '@utils/auth.js';
import { sendSuccess, sendError } from '@utils/response.js';
import { asyncHandler } from '@middleware/error.js';

const userService = new UserService();

export const register = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password, firstName, lastName } = req.body;

    if (!email || !password || !firstName || !lastName) {
      sendError(res, 400, 'Missing required fields');
      return;
    }

    const user = await userService.registerUser(email, password, firstName, lastName);

    // Generate token
    const token = AuthUtils.generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    sendSuccess(res, 201, 'User registered successfully', {
      user,
      token,
    });
  },
);

export const login = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    if (!email || !password) {
      sendError(res, 400, 'Email and password are required');
      return;
    }

    const user = await userService.loginUser(email, password);

    if (!user) {
      sendError(res, 401, 'Invalid credentials');
      return;
    }

    // Generate token
    const token = AuthUtils.generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    sendSuccess(res, 200, 'Login successful', {
      user,
      token,
    });
  },
);

export const getProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      sendError(res, 401, 'Authentication required');
      return;
    }

    const user = await userService.getUserById(req.user.id);

    if (!user) {
      sendError(res, 404, 'User not found');
      return;
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    sendSuccess(res, 200, 'Profile retrieved successfully', userWithoutPassword);
  },
);

export const updateProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      sendError(res, 401, 'Authentication required');
      return;
    }

    const updates = req.body;

    // Prevent updating password through this endpoint
    delete updates.password;
    delete updates.role;

    const user = await userService.updateUser(req.user.id, updates);

    if (!user) {
      sendError(res, 404, 'User not found');
      return;
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    sendSuccess(res, 200, 'Profile updated successfully', userWithoutPassword);
  },
);
