import { Router } from "express";
import * as registrationController from "../controllers/registration.controller.js";
import { authenticate } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { registrationIdParamSchema } from "../validators/event.validator.js";

export const registrationRoutes = Router();

registrationRoutes.get("/me/registrations", authenticate, asyncHandler(registrationController.myRegistrations));
registrationRoutes.get(
  "/registrations/:registrationId/ticket",
  authenticate,
  validate({ params: registrationIdParamSchema }),
  asyncHandler(registrationController.ticket)
);
