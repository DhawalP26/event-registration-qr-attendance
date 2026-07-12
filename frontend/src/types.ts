export type Role = "STUDENT" | "ADMIN";
export type EventStatus = "UPCOMING" | "CANCELLED" | "COMPLETED";
export type RegistrationStatus = "REGISTERED" | "CHECKED_IN" | "CANCELLED";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  venue: string;
  category: string;
  startsAt: string;
  endsAt: string;
  capacity: number;
  status: EventStatus;
  registrationsCount?: number;
};

export type Registration = {
  id: string;
  eventId: string;
  userId: string;
  qrToken: string;
  status: RegistrationStatus;
  registeredAt: string;
  checkedInAt: string | null;
  event: Event;
  user?: User;
};
