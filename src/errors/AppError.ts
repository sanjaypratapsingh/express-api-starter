/**
 * Base error class for application-specific errors.
 * Extends the native Error class with HTTP status code and operational flag.
 */
export abstract class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  /**
 * Creates a new AppError instance.
 *
 * @param message - Error message
 * @param statusCode - HTTP status code
 */
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}
