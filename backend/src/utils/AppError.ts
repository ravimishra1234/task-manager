// Custom error class that carries an HTTP status code.
// Services throw this; the global error middleware catches it and responds correctly.

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // tells the error middleware this is expected
    Error.captureStackTrace(this, this.constructor);
  }
}