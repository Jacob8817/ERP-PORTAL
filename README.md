# ERP Portal

**Academic administration and attendance dashboard**

ERP Portal is a full-stack academic management prototype that connects student and teacher-facing dashboards with an Express API and a MongoDB database. It explores student records, subject management, attendance data and academic dashboard visualization.

## Features

- Student records and authentication endpoints.
- Subject-list management and student-specific subject queries.
- Attendance-related data recording and retrieval.
- Student and teacher portal UI components.
- Attendance charts, timetable and examination dashboard components.

## Technology stack

React 18, Vite, Tailwind CSS, Material Tailwind, ApexCharts, React Router, Node.js, Express 4 and MongoDB/Mongoose.

## Local development

Prerequisites: Node.js and a MongoDB instance.

```bash
git clone https://github.com/Jacob8817/ERP-PORTAL.git
cd ERP-PORTAL
```

Start the API in one terminal:

```bash
cd backend
npm ci
npm start
```

Configure your own local MongoDB connection as required by `dbses/mongo.js`. The backend listens on port 9000.

Start the frontend in a second terminal from the repository root:

```bash
cd erp
npm ci
npm run dev
```

Open the URL printed by Vite and ensure the frontend API configuration points to the backend.

## API overview

| Method | Route |
| --- | --- |
| POST | /api |
| POST | /api/authenticate |
| GET, POST | /api/subjectlist |
| GET | /api/:collegeId |
| GET | /api/subjectlist/:collegeId |
| GET, POST | /api/attained/:collegeid/:subjectCode |

## Repository layout

- `erp/src/components/` — student-facing dashboard components.
- `erp/src/context/` — frontend state and data contexts.
- `erp/src/Teacher Portal/` — teacher portal UI.
- `backend/model/` — MongoDB models.
- `backend/server.js` — Express routes.

## Development checks

From `erp/`, run `npm run lint` and `npm run build`.

## Scope

This is an academic software prototype rather than a production institutional ERP. Review authentication, authorization, input validation and data protection before using real student records. Keep database credentials out of version control.
