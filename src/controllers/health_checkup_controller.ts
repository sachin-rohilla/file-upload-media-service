import { Request, Response, NextFunction } from "express";

export const healthCheckupController = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.status(200).json({
    success: true,
    status: "ok",
    message: "file upload media service",
    timestamp: new Date().toISOString(),
  });
};
