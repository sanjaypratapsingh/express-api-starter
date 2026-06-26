import { Request, Response, NextFunction } from "express";
import { ZodObject, ZodError } from "zod";

/**
 * Middleware factory for validating requests using Zod schemas.
 * Validates body, query, and params against the provided schema.
 *
 * @param schema - Zod schema to validate against
 * @returns Express middleware function
 */
export const validate =
  (schema: ZodObject<any>) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.issues,
        });
      }
      next(error);
    }
  };
