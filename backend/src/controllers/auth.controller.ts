// Controllers are intentionally thin: validate → call service → respond.
// All business logic stays in the service layer.

import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { validateRegister, validateLogin } from '../utils/validators';
import { sendSuccess, sendError } from '../utils/response';
import { AuthenticatedRequest } from '../types';

export class AuthController {
  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const errors = validateRegister(req.body as { name: string; email: string; password: string });
      if (Object.keys(errors).length > 0) {
        sendError(res, 'Validation failed', 400, [errors]);
        return;
      }
      const result = await authService.register(req.body as { name: string; email: string; password: string });
      sendSuccess(res, 'Registration successful', result, 201);
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const errors = validateLogin(req.body as { email: string; password: string });
      if (Object.keys(errors).length > 0) {
        sendError(res, 'Validation failed', 400, [errors]);
        return;
      }
      const result = await authService.login(req.body as { email: string; password: string });
      sendSuccess(res, 'Login successful', result);
    } catch (error) {
      next(error);
    }
  };

  refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body as { refreshToken?: string };
      if (!refreshToken) {
        sendError(res, 'Refresh token is required', 400);
        return;
      }
      const tokens = await authService.refreshToken(refreshToken);
      sendSuccess(res, 'Token refreshed successfully', tokens);
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body as { refreshToken?: string };
      if (!refreshToken) {
        sendError(res, 'Refresh token is required', 400);
        return;
      }
      await authService.logout(refreshToken);
      sendSuccess(res, 'Logged out successfully');
    } catch (error) {
      next(error);
    }
  };

  logoutAll = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      await authService.logoutAll(req.user!.id);
      sendSuccess(res, 'Logged out from all devices');
    } catch (error) {
      next(error);
    }
  };

  getMe = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, 'User retrieved', req.user);
    } catch (error) {
      next(error);
    }
  };
}

export const authController = new AuthController();