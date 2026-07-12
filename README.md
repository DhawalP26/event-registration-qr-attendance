# Event Registration & QR Attendance System

A full-stack **event management platform** that enables organizers to create and manage events while allowing students to register online and mark attendance using QR code-based check-ins.

Built using **React, Node.js, Express, Prisma, and PostgreSQL**, this project demonstrates authentication, role-based authorization, QR code generation, attendance tracking, and scalable backend architecture.

---

## Features

- 🔐 JWT Authentication
- 👥 Role-based access (Admin & Student)
- 📅 Create, edit, and manage events
- 🎟️ Online event registration
- 📱 Unique QR ticket generation
- ✅ QR code attendance check-in
- 🚫 Duplicate registration prevention
- 👥 Event capacity management
- 📊 Attendance dashboard
- 📄 CSV export of attendees
- ✅ Request validation with Zod

---

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router

### Backend

- Node.js
- Express.js
- TypeScript
- Prisma ORM

### Database

- PostgreSQL (Neon)

### Authentication

- JWT
- bcrypt

### Validation

- Zod

### QR & Utilities

- qrcode
- html5-qrcode
- json2csv

### Deployment

- Frontend: Vercel
- Backend: Render
- Database: Neon PostgreSQL

---

## Project Structure

```text
event-registration-qr-attendance
│
├── backend
│   ├── prisma
│   └── src
│       ├── config
│       ├── controllers
│       ├── middlewares
│       ├── routes
│       ├── services
│       ├── validators
│       ├── utils
│       └── types
│
└── frontend
    └── src
        ├── api
        ├── components
        ├── context
        ├── hooks
        ├── pages
        └── utils
```

---

## How It Works

1. Admin creates an event with a specified capacity.
2. Students browse available events.
3. Students register for an event.
4. A unique QR ticket is generated for each registration.
5. Organizers scan the QR code at the venue.
6. Attendance is recorded instantly.
7. Admins can view attendance statistics and export attendee data.

---

## Core Functionality

### Authentication

- Secure signup and login
- Password hashing with bcrypt
- JWT-based authentication
- Protected routes

### Event Management

- Create events
- Update event details
- Cancel events
- Capacity tracking

### Registration

- Prevent duplicate registrations
- Enforce event capacity
- Generate unique registration records

### QR Attendance

- Unique QR token for every registration
- QR scanner for organizers
- Manual token verification
- Duplicate check-in prevention

### Attendance Management

- View attendee list
- Track attendance status
- Export attendees as CSV

---

## API Endpoints

### Authentication

- `POST /api/auth/signup`
- `POST /api/auth/login`

### Events

- `GET /api/events`
- `GET /api/events/:id`
- `POST /api/events`
- `PUT /api/events/:id`
- `DELETE /api/events/:id`

### Registration

- `POST /api/events/:id/register`
- `GET /api/events/:id/registrations`

### Attendance

- `POST /api/events/:id/check-in`
- `GET /api/events/:id/attendance`
- `GET /api/events/:id/export`

---

## Local Setup

### Clone the repository

```bash
git clone <repository-url>
cd event-registration-qr-attendance
```

### Install dependencies

```bash
npm install
```

### Backend

Create a `.env` file inside the `backend` folder.

```env
DATABASE_URL=
JWT_SECRET=
CLIENT_URL=http://localhost:5173
PORT=5001
```

Run Prisma migrations and seed the database.

```bash
npm run prisma:migrate
npm run seed
```

### Frontend

Create a `.env` file inside the `frontend` folder.

```env
VITE_API_BASE_URL=http://localhost:5001/api
```

### Start the application

```bash
npm run dev:backend
npm run dev:frontend
```

Frontend:

```
http://localhost:5173
```

Backend:

```
http://localhost:5001/api
```

---

## Future Improvements

- Email notifications
- Waitlist for full events
- Event categories
- Calendar integration
- Certificate generation
- Event reminders
- Multi-organization support
- Event analytics dashboard

---

## Author

**Dhawal Pathak**

GitHub: https://github.com/DhawalP26

LinkedIn: https://www.linkedin.com/in/dhawal-pathak-867810333/