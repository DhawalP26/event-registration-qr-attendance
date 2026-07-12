import type { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { AppError } from "../utils/AppError.js";
import { env } from "../config/env.js";

export function notFound(req: Request, _res: Response, next: NextFunction) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

export function errorHandler(error: Error, _req: Request, res: Response, _next: NextFunction) {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    return res.status(409).json({ message: "A record with this value already exists" });
  }

  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const payload: Record<string, unknown> = {
    message: error instanceof AppError ? error.message : "Something went wrong"
  };

  if (env.nodeEnv !== "production") {
    payload.stack = error.stack;
  }

  return res.status(statusCode).json(payload);
}
