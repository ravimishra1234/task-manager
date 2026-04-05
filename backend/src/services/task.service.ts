import { prisma } from '../config/prisma';
import { AppError } from '../utils/AppError';
import {
  Task,
  TaskStatus,
  Priority,
  CreateTaskInput,
  UpdateTaskInput,
  TaskQueryParams,
  PaginatedResponse,
} from '../types';

export class TaskService {
  async createTask(userId: string, input: CreateTaskInput): Promise<Task> {
    const task = await prisma.task.create({
      data: {
        title: input.title.trim(),
        description: input.description?.trim(),
        status: input.status ?? TaskStatus.PENDING,
        priority: input.priority ?? Priority.MEDIUM,
        dueDate: input.dueDate ? new Date(input.dueDate) : undefined,
        userId,
      },
    });
    return task as unknown as Task;
  }

  async getTasks(
    userId: string,
    query: TaskQueryParams
  ): Promise<PaginatedResponse<Task>> {
    const page = Math.max(1, parseInt(query.page ?? '1', 10));
    const limit = Math.min(100, Math.max(1, parseInt(query.limit ?? '10', 10)));
    const skip = (page - 1) * limit;

    const allowedSort = ['createdAt', 'updatedAt', 'dueDate', 'priority', 'title'];
    const sortBy = allowedSort.includes(query.sortBy ?? '')
      ? (query.sortBy as string)
      : 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';

    const where: Record<string, unknown> = { userId };
    if (query.status) where['status'] = query.status;
    if (query.priority) where['priority'] = query.priority;
    if (query.search) {
      where['OR'] = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const [total, tasks] = await Promise.all([
      prisma.task.count({ where }),
      prisma.task.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip,
        take: limit,
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: tasks as unknown as Task[],
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async getTaskById(userId: string, taskId: string): Promise<Task> {
    const task = await prisma.task.findFirst({
      where: { id: taskId, userId },
    });
    if (!task) throw new AppError('Task not found', 404);
    return task as unknown as Task;
  }

  async updateTask(
    userId: string,
    taskId: string,
    input: UpdateTaskInput
  ): Promise<Task> {
    await this.getTaskById(userId, taskId);

    const task = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(input.title !== undefined && { title: input.title.trim() }),
        ...(input.description !== undefined && {
          description: input.description.trim(),
        }),
        ...(input.status !== undefined && { status: input.status }),
        ...(input.priority !== undefined && { priority: input.priority }),
        ...(input.dueDate !== undefined && {
          dueDate: input.dueDate ? new Date(input.dueDate) : null,
        }),
      },
    });
    return task as unknown as Task;
  }

  async deleteTask(userId: string, taskId: string): Promise<void> {
    await this.getTaskById(userId, taskId);
    await prisma.task.delete({ where: { id: taskId } });
  }

  // ── NEW: Toggle task status ──────────────────────────────────────────────
  async toggleTask(userId: string, taskId: string): Promise<Task> {
    const task = await this.getTaskById(userId, taskId);

    // Cycle: PENDING → IN_PROGRESS → COMPLETED → PENDING
    const nextStatus: Record<string, string> = {
      PENDING: 'IN_PROGRESS',
      IN_PROGRESS: 'COMPLETED',
      COMPLETED: 'PENDING',
      CANCELLED: 'PENDING',
    };

    const newStatus = nextStatus[task.status] ?? 'PENDING';

    const updated = await prisma.task.update({
      where: { id: taskId },
      data: { status: newStatus },
    });

    return updated as unknown as Task;
  }

  async getTaskStats(userId: string): Promise<Record<string, number>> {
    const stats = await prisma.task.groupBy({
      by: ['status'],
      where: { userId },
      _count: { status: true },
    });

    const result: Record<string, number> = {};
    for (const item of stats) {
      const key: string = item.status;
      const count: number = item._count.status;
      result[key] = count;
    }
    return result;
  }
}

export const taskService = new TaskService();