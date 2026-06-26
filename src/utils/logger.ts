import { env } from "../config/env.js";

/**
 * Available log levels.
 */
type LogLevel = "info" | "warn" | "error" | "debug";

/**
 * Logger utility for application logging.
 * Only logs in development environment.
 */
class Logger {
  private isDevelopment: boolean;

  /**
 * Creates a new Logger instance.
 */
  constructor() {
    this.isDevelopment = env.NODE_ENV === "development";
  }

  /**
 * Formats a log message with timestamp and level.
 *
 * @param level - Log level
 * @param message - Log message
 * @param meta - Optional metadata object
 * @returns Formatted log message string
 */
  private formatMessage(level: LogLevel, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    const metaStr = meta ? ` ${JSON.stringify(meta)}` : "";
    return `[${timestamp}] [${level.toUpperCase()}] ${message}${metaStr}`;
  }

  /**
 * Logs an info message.
 *
 * @param message - Message to log
 * @param meta - Optional metadata to include
 */
  info(message: string, meta?: any): void {
    if (this.isDevelopment) {
      console.log(this.formatMessage("info", message, meta));
    }
  }

  /**
 * Logs a warning message.
 *
 * @param message - Message to log
 * @param meta - Optional metadata to include
 */
  warn(message: string, meta?: any): void {
    if (this.isDevelopment) {
      console.warn(this.formatMessage("warn", message, meta));
    }
  }

  /**
 * Logs an error message.
 *
 * @param message - Message to log
 * @param error - Optional error object or metadata
 */
  error(message: string, error?: Error | any): void {
    if (this.isDevelopment) {
      console.error(this.formatMessage("error", message, error));
    }
  }

  /**
 * Logs a debug message.
 *
 * @param message - Message to log
 * @param meta - Optional metadata to include
 */
  debug(message: string, meta?: any): void {
    if (this.isDevelopment) {
      console.debug(this.formatMessage("debug", message, meta));
    }
  }
}

/**
 * Singleton logger instance for use throughout the application.
 */
export const logger = new Logger();
