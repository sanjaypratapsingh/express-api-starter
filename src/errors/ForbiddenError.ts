import { AppError } from "./AppError.js";

/**
 * Error for forbidden (403 status code).
 * Used when the user is authenticated but lacks permission.
 */
export class ForbiddenError extends AppError {
  /**
 * Creates a new ForbiddenError instance.
 *
 * @param message - Error message (default: "Forbidden")
 */
  constructor(message: string = "Forbidden") {
    super(message, 403);
  }
}
