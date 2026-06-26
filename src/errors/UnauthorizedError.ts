import { AppError } from "./AppError.js";

/**
 * Error for unauthorized (401 status code).
 * Used when authentication is required but not provided.
 */
export class UnauthorizedError extends AppError {
  /**
 * Creates a new UnauthorizedError instance.
 *
 * @param message - Error message (default: "Unauthorized")
 */
  constructor(message: string = "Unauthorized") {
    super(message, 401);
  }
}
