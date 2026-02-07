import { Request, Response, NextFunction } from "express";

export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = err.statusCode || 500;
  const message = err.message;
  console.error("❌ Error:", {
    message: message,
    stack: err.stack,
  });
  res.status(statusCode).json({
    success: false,
    message: `${statusCode === 500 ? "Internal Server Error" : message}`,
  });
};
