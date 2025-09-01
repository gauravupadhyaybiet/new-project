# Fullstack OTP + Google Auth + JWT Notes App (TypeScript)

## Overview
- Frontend: React + TypeScript (Vite)
- Backend: Node.js + Express + TypeScript
- Database: MongoDB (Mongoose)
- Features: Email OTP via Resend, Google OAuth (Passport), JWT auth, Notes CRUD

## Quickstart

### Backend
1. cd backend
2. cp .env.example .env and fill values (MONGO_URI, RESEND_API_KEY, JWT_SECRET, FRONTEND_URL, GOOGLE_*)
3. npm install
4. npm run dev

### Frontend
1. cd frontend
2. cp .env.example .env
3. npm install
4. npm run dev

Frontend runs on http://localhost:3000 and backend on http://localhost:4000
