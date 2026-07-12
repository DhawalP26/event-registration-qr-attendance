import { EventStatus, RegistrationStatus } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";

export async function listEvents() {
  const events = await prisma.event.findMany({
    orderBy: { startsAt: "asc" },
    include: {
      _count: {
        select: {
          registrations: {
            where: { status: { in: [RegistrationStatus.REGISTERED, RegistrationStatus.CHECKED_IN] } }
          }
        }
      }
    }
  });

  return events.map((event) => ({
    ...event,
    registrationsCount: event._count.registrations
  }));
}

export async function getEvent(eventId: string) {
  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: {
      createdBy: { select: { id: true, name: true, email: true } },
      _count: {
        select: {
          registrations: {
            where: { status: { in: [RegistrationStatus.REGISTERED, RegistrationStatus.CHECKED_IN] } }
          }
        }
      }
    }
  });

  if (!event) {
    throw new AppError("Event not found", 404);
  }

  return {
    ...event,
    registrationsCount: event._count.registrations
  };
}

export async function createEvent(adminId: string, input: EventInput) {
  return prisma.event.create({
    data: {
      ...input,
      status: EventStatus.UPCOMING,
      createdById: adminId
    }
  });
}

export async function updateEvent(eventId: string, input: Partial<EventInput>) {
  await getEvent(eventId);
  return prisma.event.update({
    where: { id: eventId },
    data: input
  });
}

export async function cancelEvent(eventId: string) {
  await getEvent(eventId);
  return prisma.event.update({
    where: { id: eventId },
    data: { status: EventStatus.CANCELLED }
  });
}

type EventInput = {
  title: string;
  description: string;
  venue: string;
  category: string;
  startsAt: Date;
  endsAt: Date;
  capacity: number;
};
