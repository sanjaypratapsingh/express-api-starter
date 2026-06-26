import { AppError } from "./AppError.js";

/**
 * Error for not found (404 status code).
 * Used when a requested resource does not exist.
 */
export class NotFoundError extends AppError {
  /**
 * Creates a new NotFoundError instance.
 *
 * @param message - Error message (default: "Resource not found")
 */
  constructor(message: string = "Resource not found") {
    super(message, 404);
  }
}
