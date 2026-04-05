// No Prisma imports — use local enums from types
import { TaskStatus, Priority, RegisterInput, LoginInput, CreateTaskInput, UpdateTaskInput } from '../types';

type ValidationErrors = Record<string, string>;

export const validateRegister = (input: RegisterInput): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!input.name || input.name.trim().length < 2) {
    errors['name'] = 'Name must be at least 2 characters';
  }
  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors['email'] = 'Valid email is required';
  }
  if (!input.password || input.password.length < 8) {
    errors['password'] = 'Password must be at least 8 characters';
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(input.password)) {
    errors['password'] = 'Password must have uppercase, lowercase and a number';
  }

  return errors;
};

export const validateLogin = (input: LoginInput): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors['email'] = 'Valid email is required';
  }
  if (!input.password) {
    errors['password'] = 'Password is required';
  }

  return errors;
};

export const validateCreateTask = (input: CreateTaskInput): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!input.title || input.title.trim().length < 2) {
    errors['title'] = 'Title must be at least 2 characters';
  }
  if (input.title && input.title.length > 200) {
    errors['title'] = 'Title must not exceed 200 characters';
  }
  if (input.description && input.description.length > 2000) {
    errors['description'] = 'Description must not exceed 2000 characters';
  }
  if (input.status && !Object.values(TaskStatus).includes(input.status)) {
    errors['status'] = `Status must be one of: ${Object.values(TaskStatus).join(', ')}`;
  }
  if (input.priority && !Object.values(Priority).includes(input.priority)) {
    errors['priority'] = `Priority must be one of: ${Object.values(Priority).join(', ')}`;
  }
  if (input.dueDate && isNaN(Date.parse(input.dueDate))) {
    errors['dueDate'] = 'Invalid date format';
  }

  return errors;
};

export const validateUpdateTask = (input: UpdateTaskInput): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (input.title !== undefined && input.title.trim().length < 2) {
    errors['title'] = 'Title must be at least 2 characters';
  }
  if (input.title && input.title.length > 200) {
    errors['title'] = 'Title must not exceed 200 characters';
  }
  if (input.description && input.description.length > 2000) {
    errors['description'] = 'Description must not exceed 2000 characters';
  }
  if (input.status && !Object.values(TaskStatus).includes(input.status)) {
    errors['status'] = `Status must be one of: ${Object.values(TaskStatus).join(', ')}`;
  }
  if (input.priority && !Object.values(Priority).includes(input.priority)) {
    errors['priority'] = `Priority must be one of: ${Object.values(Priority).join(', ')}`;
  }
  if (input.dueDate && isNaN(Date.parse(input.dueDate))) {
    errors['dueDate'] = 'Invalid date format';
  }

  return errors;
};