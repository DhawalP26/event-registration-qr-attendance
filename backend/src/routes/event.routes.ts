import { Role } from "@prisma/client";
import { Router } from "express";
import * as attendanceController from "../controllers/attendance.controller.js";
import * as eventController from "../controllers/event.controller.js";
import * as registrationController from "../controllers/registration.controller.js";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  attendanceQuerySchema,
  checkInSchema,
  eventIdParamSchema,
  eventSchema,
  updateEventSchema
} from "../validators/event.validator.js";

export const eventRoutes = Router();

eventRoutes.get("/", asyncHandler(eventController.listEvents));
eventRoutes.get("/:eventId", validate({ params: eventIdParamSchema }), asyncHandler(eventController.getEvent));

eventRoutes.post(
  "/",
  authenticate,
  requireRole(Role.ADMIN),
  validate({ body: eventSchema }),
  asyncHandler(eventController.createEvent)
);

eventRoutes.patch(
  "/:eventId",
  authenticate,
  requireRole(Role.ADMIN),
  validate({ params: eventIdParamSchema, body: updateEventSchema }),
  asyncHandler(eventController.updateEvent)
);

eventRoutes.delete(
  "/:eventId",
  authenticate,
  requireRole(Role.ADMIN),
  validate({ params: eventIdParamSchema }),
  asyncHandler(eventController.cancelEvent)
);

eventRoutes.post(
  "/:eventId/register",
  authenticate,
  requireRole(Role.STUDENT),
  validate({ params: eventIdParamSchema }),
  asyncHandler(registrationController.registerForEvent)
);

eventRoutes.get(
  "/:eventId/registrations",
  authenticate,
  requireRole(Role.ADMIN),
  validate({ params: eventIdParamSchema, query: attendanceQuerySchema }),
  asyncHandler(registrationController.eventRegistrations)
);

eventRoutes.post(
  "/:eventId/check-in",
  authenticate,
  requireRole(Role.ADMIN),
  validate({ params: eventIdParamSchema, body: checkInSchema }),
  asyncHandler(attendanceController.checkIn)
);

eventRoutes.get(
  "/:eventId/attendance",
  authenticate,
  requireRole(Role.ADMIN),
  validate({ params: eventIdParamSchema, query: attendanceQuerySchema }),
  asyncHandler(attendanceController.attendance)
);

eventRoutes.get(
  "/:eventId/export.csv",
  authenticate,
  requireRole(Role.ADMIN),
  validate({ params: eventIdParamSchema }),
  asyncHandler(attendanceController.exportCsv)
);
