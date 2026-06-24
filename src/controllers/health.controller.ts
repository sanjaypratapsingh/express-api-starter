import { Request, Response } from "express";

export const healthCheck = (req: Request, res: Response) => {
  const uptime = process.uptime();
  const timestamp = new Date().toISOString();

  res.json({
    status: "ok",
    uptime: Math.floor(uptime),
    timestamp,
  });
};
