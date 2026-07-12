import type { Request, Response } from "express";
import { RegistrationStatus } from "@prisma/client";
import * as registrationService from "../services/registration.service.js";

export async function registerForEvent(req: Request, res: Response) {
  const registration = await registrationService.registerForEvent(String(req.params.eventId), req.user!.id);
  res.status(201).json({ registration });
}

export async function myRegistrations(req: Request, res: Response) {
  const registrations = await registrationService.getMyRegistrations(req.user!.id);
  res.json({ registrations });
}

export async function eventRegistrations(req: Request, res: Response) {
  const registrations = await registrationService.getEventRegistrations(
    String(req.params.eventId),
    req.query.status as RegistrationStatus | "ALL" | undefined
  );
  res.json({ registrations });
}

export async function ticket(req: Request, res: Response) {
  const result = await registrationService.getTicket(String(req.params.registrationId), req.user!.id);
  res.json(result);
}
