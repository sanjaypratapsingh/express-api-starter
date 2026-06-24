import morgan from "morgan";
import { env } from "../config/env.js";

export const requestLogger = () => {
  if (env.NODE_ENV === "development") {
    return morgan("dev");
  }
  return morgan("combined");
};
