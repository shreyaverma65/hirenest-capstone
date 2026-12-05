
# HireNest: Job & Internship Portal (MERN)

A full-stack job and internship portal where candidates browse and apply, employers post openings and manage applicants, and admins manage users.

**Live site:** https://hirenest-capstone.vercel.app
**API:** https://hirenest-api-2f4a.onrender.com/api/health
**Note:** the backend is on a free tier, so the first request can take about 50 seconds.

## Features
- Register/login with JWT, bcrypt password hashing, protected routes
- Three roles: Candidate, Employer, Admin (enforced on backend routes)
- Employers: post, view and delete jobs/internships; view applicants; shortlist, interview or reject
- Candidates: search and filter jobs, apply with resume link and cover note, no duplicate applications, track status
- Admin: view users, activate/deactivate accounts
- Profile page with password change, pagination, loading/empty states, toast notifications

## Tech stack
React (Vite), Tailwind CSS, React Router, Axios, Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs

## Demo accounts
| Role | Email | Password |
|---|---|---|
| Admin | admin@hirenest.com | admin123 |
| Employer | employer@hirenest.com | employer123 |
| Candidate | candidate@hirenest.com | candidate123 |

## Setup
1. `cd server && npm install`, create `.env` with `PORT`, `MONGO_URI`, `JWT_SECRET`, then `node seed.js` and `npm run dev`
2. `cd client && npm install && npm run dev` (optional env: `VITE_API_URL`)

## Main API routes
- POST /api/auth/register, POST /api/auth/login, PUT /api/auth/profile
- GET/POST /api/jobs, GET/PUT/DELETE /api/jobs/:id, GET /api/jobs/mine
- POST /api/applications/:jobId, GET /api/applications/mine, GET /api/applications/job/:jobId, PUT /api/applications/:id/status
- GET /api/admin/users, PUT /api/admin/users/:id/toggle

## Database models
User, Job, Application

## Credits and AI assistance
AI tools were used to assist with parts of the frontend and backend code. All code was reviewed, run and tested by me.