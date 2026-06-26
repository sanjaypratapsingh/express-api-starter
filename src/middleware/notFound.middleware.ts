import { Request, Response } from "express";

/**
 * Middleware for handling 404 Not Found errors.
 * Called when no route matches the request.
 *
 * @param req - Express request object
 * @param res - Express response object
 */
export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
};
