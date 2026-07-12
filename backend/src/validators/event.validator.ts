import { z } from "zod";

export const eventIdParamSchema = z.object({
  eventId: z.string().min(1)
});

export const registrationIdParamSchema = z.object({
  registrationId: z.string().min(1)
});

const eventBaseSchema = z
  .object({
    title: z.string().min(3),
    description: z.string().min(10),
    venue: z.string().min(2),
    category: z.string().min(2),
    startsAt: z.coerce.date(),
    endsAt: z.coerce.date(),
    capacity: z.coerce.number().int().positive()
  });

export const eventSchema = eventBaseSchema.refine((data) => data.endsAt > data.startsAt, {
  message: "Event end time must be after start time",
  path: ["endsAt"]
});

export const updateEventSchema = eventBaseSchema.partial().refine(
  (data) => {
    if (data.startsAt && data.endsAt) return data.endsAt > data.startsAt;
    return true;
  },
  {
    message: "Event end time must be after start time",
    path: ["endsAt"]
  }
);

export const attendanceQuerySchema = z.object({
  status: z.enum(["REGISTERED", "CHECKED_IN", "CANCELLED", "ALL"]).optional()
});

export const checkInSchema = z.object({
  qrToken: z.string().min(10)
});
