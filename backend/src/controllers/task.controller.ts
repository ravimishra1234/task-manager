import { Response, NextFunction } from 'express';
import { taskService } from '../services/task.service';
import { validateCreateTask, validateUpdateTask } from '../utils/validators';
import { sendSuccess, sendError } from '../utils/response';
import {
  AuthenticatedRequest,
  TaskQueryParams,
  CreateTaskInput,
  UpdateTaskInput,
} from '../types';

export class TaskController {
  createTask = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const errors = validateCreateTask(req.body as CreateTaskInput);
      if (Object.keys(errors).length > 0) {
        sendError(res, 'Validation failed', 400, [errors]);
        return;
      }
      const task = await taskService.createTask(
        req.user!.id,
        req.body as CreateTaskInput
      );
      sendSuccess(res, 'Task created successfully', task, 201);
    } catch (error) {
      next(error);
    }
  };

  getTasks = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await taskService.getTasks(
        req.user!.id,
        req.query as unknown as TaskQueryParams
      );
      sendSuccess(res, 'Tasks retrieved successfully', result);
    } catch (error) {
      next(error);
    }
  };

  getTask = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const task = await taskService.getTaskById(
        req.user!.id,
        req.params['id'] as string
      );
      sendSuccess(res, 'Task retrieved successfully', task);
    } catch (error) {
      next(error);
    }
  };

  updateTask = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const errors = validateUpdateTask(req.body as UpdateTaskInput);
      if (Object.keys(errors).length > 0) {
        sendError(res, 'Validation failed', 400, [errors]);
        return;
      }
      const task = await taskService.updateTask(
        req.user!.id,
        req.params['id'] as string,
        req.body as UpdateTaskInput
      );
      sendSuccess(res, 'Task updated successfully', task);
    } catch (error) {
      next(error);
    }
  };

  deleteTask = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      await taskService.deleteTask(
        req.user!.id,
        req.params['id'] as string
      );
      sendSuccess(res, 'Task deleted successfully');
    } catch (error) {
      next(error);
    }
  };

  // ── NEW: Toggle task status ──────────────────────────────────────────────
  toggleTask = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const task = await taskService.toggleTask(
        req.user!.id,
        req.params['id'] as string
      );
      sendSuccess(res, 'Task status toggled successfully', task);
    } catch (error) {
      next(error);
    }
  };

  getStats = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const stats = await taskService.getTaskStats(req.user!.id);
      sendSuccess(res, 'Task stats retrieved', stats);
    } catch (error) {
      next(error);
    }
  };
}

export const taskController = new TaskController();