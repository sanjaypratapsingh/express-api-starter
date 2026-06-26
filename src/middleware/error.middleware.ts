import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError.js";

/**
 * Global error handling middleware.
 * Catches all errors and returns appropriate HTTP responses.
 * Includes stack traces in development environment.
 *
 * @param err - Error object
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next function
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    const isDevelopment = process.env.NODE_ENV === "development";

    const response: {
      success: false;
      message: string;
      stack?: string;
    } = {
      success: false,
      message: err.message,
    };

    if (isDevelopment) {
      response.stack = err.stack;
    }

    return res.status(err.statusCode).json(response);
  }

  // For non-operational errors
  const isDevelopment = process.env.NODE_ENV === "development";
  const response: {
    success: false;
    message: string;
    stack?: string;
  } = {
    success: false,
    message: "Internal Server Error",
  };

  if (isDevelopment) {
    response.message = err.message;
    response.stack = err.stack;
  }

  res.status(500).json(response);
};
