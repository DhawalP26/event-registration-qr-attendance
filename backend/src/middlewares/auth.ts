import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { Role } from "@prisma/client";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

type TokenPayload = {
  id: string;
  role: Role;
  email: string;
};

export function signToken(payload: TokenPayload) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: "7d" });
}

export function authenticate(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;

  if (!token) {
    return next(new AppError("Authentication required", 401));
  }

  try {
    req.user = jwt.verify(token, env.jwtSecret) as TokenPayload;
    return next();
  } catch {
    return next(new AppError("Invalid or expired token", 401));
  }
}

export function requireRole(role: Role) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Authentication required", 401));
    }

    if (req.user.role !== role) {
      return next(new AppError("You do not have permission to access this resource", 403));
    }

    return next();
  };
}
