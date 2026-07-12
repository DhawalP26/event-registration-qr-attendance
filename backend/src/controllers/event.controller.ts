import type { Request, Response } from "express";
import * as eventService from "../services/event.service.js";

export async function listEvents(_req: Request, res: Response) {
  const events = await eventService.listEvents();
  res.json({ events });
}

export async function getEvent(req: Request, res: Response) {
  const event = await eventService.getEvent(String(req.params.eventId));
  res.json({ event });
}

export async function createEvent(req: Request, res: Response) {
  const event = await eventService.createEvent(req.user!.id, req.body);
  res.status(201).json({ event });
}

export async function updateEvent(req: Request, res: Response) {
  const event = await eventService.updateEvent(String(req.params.eventId), req.body);
  res.json({ event });
}

export async function cancelEvent(req: Request, res: Response) {
  const event = await eventService.cancelEvent(String(req.params.eventId));
  res.json({ event });
}
