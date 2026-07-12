import bcrypt from "bcryptjs";
import { PrismaClient, RegistrationStatus, Role } from "@prisma/client";
import { randomBytes } from "node:crypto";

const prisma = new PrismaClient();

const password = "Password@123";

async function main() {
  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@campus.test" },
    update: {},
    create: {
      name: "Campus Organizer",
      email: "admin@campus.test",
      passwordHash,
      role: Role.ADMIN
    }
  });

  const studentA = await prisma.user.upsert({
    where: { email: "aarav@student.test" },
    update: {},
    create: {
      name: "Aarav Sharma",
      email: "aarav@student.test",
      passwordHash,
      role: Role.STUDENT
    }
  });

  await prisma.user.upsert({
    where: { email: "meera@student.test" },
    update: {},
    create: {
      name: "Meera Iyer",
      email: "meera@student.test",
      passwordHash,
      role: Role.STUDENT
    }
  });

  const now = Date.now();
  const events = [
    {
      title: "AI Workshop",
      description: "Hands-on workshop covering prompts, model APIs, and mini project ideas.",
      venue: "Seminar Hall A",
      category: "Workshop",
      startsAt: new Date(now + 3 * 24 * 60 * 60 * 1000),
      endsAt: new Date(now + 3 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
      capacity: 80
    },
    {
      title: "Web Dev Sprint",
      description: "A fast-paced club event where students ship a small React app in teams.",
      venue: "Computer Lab 2",
      category: "Hackathon",
      startsAt: new Date(now + 7 * 24 * 60 * 60 * 1000),
      endsAt: new Date(now + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000),
      capacity: 50
    },
    {
      title: "Placement Prep Talk",
      description: "Senior students explain internship resumes, interview prep, and project demos.",
      venue: "Auditorium",
      category: "Talk",
      startsAt: new Date(now + 12 * 24 * 60 * 60 * 1000),
      endsAt: new Date(now + 12 * 24 * 60 * 60 * 1000 + 90 * 60 * 1000),
      capacity: 150
    }
  ];

  for (const item of events) {
    const event = await prisma.event.upsert({
      where: { id: item.title.toLowerCase().replaceAll(" ", "-") },
      update: item,
      create: {
        id: item.title.toLowerCase().replaceAll(" ", "-"),
        ...item,
        createdById: admin.id
      }
    });

    if (event.title === "AI Workshop") {
      await prisma.registration.upsert({
        where: { eventId_userId: { eventId: event.id, userId: studentA.id } },
        update: {},
        create: {
          eventId: event.id,
          userId: studentA.id,
          qrToken: randomBytes(32).toString("hex"),
          status: RegistrationStatus.REGISTERED
        }
      });
    }
  }

  console.log("Seeded demo data");
  console.log("Admin: admin@campus.test / Password@123");
  console.log("Student: aarav@student.test / Password@123");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
