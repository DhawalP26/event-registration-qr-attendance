import { randomBytes } from "node:crypto";
import QRCode from "qrcode";
import { EventStatus, RegistrationStatus } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

const activeStatuses: RegistrationStatus[] = [RegistrationStatus.REGISTERED, RegistrationStatus.CHECKED_IN];

export async function registerForEvent(eventId: string, userId: string) {
  return prisma.$transaction(async (tx) => {
    const event = await tx.event.findUnique({ where: { id: eventId } });
    if (!event) {
      throw new AppError("Event not found", 404);
    }

    if (event.status !== EventStatus.UPCOMING || event.startsAt <= new Date()) {
      throw new AppError("Registration is closed for this event", 400);
    }

    const existing = await tx.registration.findUnique({
      where: { eventId_userId: { eventId, userId } }
    });
    if (existing && activeStatuses.includes(existing.status)) {
      throw new AppError("You are already registered for this event", 409);
    }

    const registrationCount = await tx.registration.count({
      where: { eventId, status: { in: activeStatuses } }
    });
    if (registrationCount >= event.capacity) {
      throw new AppError("Event capacity is full", 400);
    }

    return tx.registration.create({
      data: {
        eventId,
        userId,
        qrToken: randomBytes(32).toString("hex")
      },
      include: { event: true }
    });
  });
}

export async function getMyRegistrations(userId: string) {
  return prisma.registration.findMany({
    where: { userId },
    orderBy: { registeredAt: "desc" },
    include: { event: true }
  });
}

export async function getTicket(registrationId: string, userId: string) {
  const registration = await prisma.registration.findUnique({
    where: { id: registrationId },
    include: {
      event: true,
      user: { select: { id: true, name: true, email: true } }
    }
  });

  if (!registration) {
    throw new AppError("Registration not found", 404);
  }

  if (registration.userId !== userId) {
    throw new AppError("You can only view your own tickets", 403);
  }

  const checkInUrl = `${env.clientUrl}/admin/events/${registration.eventId}/attendance?token=${registration.qrToken}`;
  const qrCodeDataUrl = await QRCode.toDataURL(checkInUrl);

  return {
    registration,
    qrToken: registration.qrToken,
    qrCodeDataUrl,
    checkInUrl
  };
}

export async function getEventRegistrations(eventId: string, status?: RegistrationStatus | "ALL") {
  return prisma.registration.findMany({
    where: {
      eventId,
      ...(status && status !== "ALL" ? { status } : {})
    },
    orderBy: { registeredAt: "asc" },
    include: {
      user: { select: { id: true, name: true, email: true } },
      event: true
    }
  });
}

export async function checkIn(eventId: string, qrToken: string) {
  const registration = await prisma.registration.findFirst({
    where: { eventId, qrToken },
    include: {
      user: { select: { id: true, name: true, email: true } },
      event: true
    }
  });

  if (!registration) {
    throw new AppError("Invalid ticket for this event", 404);
  }

  if (registration.status === RegistrationStatus.CANCELLED) {
    throw new AppError("This registration is cancelled", 400);
  }

  if (registration.status === RegistrationStatus.CHECKED_IN) {
    throw new AppError("Attendee is already checked in", 409);
  }

  return prisma.registration.update({
    where: { id: registration.id },
    data: {
      status: RegistrationStatus.CHECKED_IN,
      checkedInAt: new Date()
    },
    include: {
      user: { select: { id: true, name: true, email: true } },
      event: true
    }
  });
}

export async function getAttendanceSummary(eventId: string, status?: RegistrationStatus | "ALL") {
  const event = await prisma.event.findUnique({ where: { id: eventId } });
  if (!event) {
    throw new AppError("Event not found", 404);
  }

  const [registrations, totalRegistrations, checkedInCount] = await Promise.all([
    getEventRegistrations(eventId, status),
    prisma.registration.count({
      where: { eventId, status: { in: activeStatuses } }
    }),
    prisma.registration.count({
      where: { eventId, status: RegistrationStatus.CHECKED_IN }
    })
  ]);

  return {
    event,
    counts: {
      totalRegistrations,
      checkedInCount,
      absentCount: totalRegistrations - checkedInCount
    },
    registrations
  };
}
