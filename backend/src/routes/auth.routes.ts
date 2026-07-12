import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { loginSchema, signupSchema } from "../validators/auth.validator.js";

export const authRoutes = Router();

authRoutes.post("/signup", validate({ body: signupSchema }), asyncHandler(authController.signup));
authRoutes.post("/login", validate({ body: loginSchema }), asyncHandler(authController.login));
authRoutes.get("/me", authenticate, asyncHandler(authController.me));
