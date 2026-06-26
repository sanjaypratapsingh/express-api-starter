import morgan from "morgan";
import { env } from "../config/env.js";

/**
 * Request logging middleware factory.
 * Returns morgan middleware with appropriate format based on environment.
 * Uses 'dev' format in development, 'combined' in production.
 *
 * @returns Morgan middleware function
 */
export const requestLogger = () => {
  if (env.NODE_ENV === "development") {
    return morgan("dev");
  }
  return morgan("combined");
};
