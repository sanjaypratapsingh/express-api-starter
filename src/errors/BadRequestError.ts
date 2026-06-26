import { AppError } from "./AppError.js";

/**
 * Error for bad request (400 status code).
 * Used when the request is malformed or contains invalid data.
 */
export class BadRequestError extends AppError {
  /**
 * Creates a new BadRequestError instance.
 *
 * @param message - Error message (default: "Bad Request")
 */
  constructor(message: string = "Bad Request") {
    super(message, 400);
  }
}
