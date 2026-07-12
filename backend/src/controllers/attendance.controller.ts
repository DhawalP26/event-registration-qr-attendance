import type { Request, Response } from "express";
import { Parser } from "json2csv";
import type { RegistrationStatus } from "@prisma/client";
import * as registrationService from "../services/registration.service.js";

export async function checkIn(req: Request, res: Response) {
  const registration = await registrationService.checkIn(String(req.params.eventId), req.body.qrToken);
  res.json({ message: "Check-in successful", registration });
}

export async function attendance(req: Request, res: Response) {
  const summary = await registrationService.getAttendanceSummary(
    String(req.params.eventId),
    req.query.status as RegistrationStatus | "ALL" | undefined
  );
  res.json(summary);
}

export async function exportCsv(req: Request, res: Response) {
  const eventId = String(req.params.eventId);
  const registrations = await registrationService.getEventRegistrations(eventId, "ALL");
  const rows = registrations.map((registration) => ({
    name: registration.user.name,
    email: registration.user.email,
    registrationTime: registration.registeredAt.toISOString(),
    checkInStatus: registration.status,
    checkInTime: registration.checkedInAt?.toISOString() ?? ""
  }));

  const parser = new Parser({
    fields: ["name", "email", "registrationTime", "checkInStatus", "checkInTime"]
  });

  res.header("Content-Type", "text/csv");
  res.attachment(`event-${eventId}-attendees.csv`);
  res.send(parser.parse(rows));
}
