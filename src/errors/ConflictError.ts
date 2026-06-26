import { AppError } from "./AppError.js";

/**
 * Error for conflict (409 status code).
 * Used when the request conflicts with the current state of the resource.
 */
export class ConflictError extends AppError {
  /**
 * Creates a new ConflictError instance.
 *
 * @param message - Error message (default: "Resource conflict")
 */
  constructor(message: string = "Resource conflict") {
    super(message, 409);
  }
}
