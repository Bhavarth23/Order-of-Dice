# Order of Dice

Order of Dice is a premium, secret-society-styled board game community in Indore.
This full-stack platform lets users discover curated game nights, book seats, explore a game library, and connect with a growing tabletop community.

## Highlights
- Immersive "guild" aesthetic UI with premium gold-on-ink palette
- Event discovery + booking workflow
- Game library + partner cafe listings
- Community page with testimonials and stats
- Admin-ready data model for events, games, cafes, and bookings

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB
- Authentication: JWT (localStorage session + role handling)

## Repository Structure
- `frontend/` React + Vite app
- `backend/` Express API + MongoDB models

## Prerequisites
- Node.js 18+ (recommended)
- MongoDB (local or hosted)

## Environment Setup

### Backend
```
cd backend
copy .env.example .env
```
Update `.env` with your MongoDB URL and JWT secret.

### Frontend
```
cd frontend
copy .env.example .env
```
Set `VITE_API_BASE_URL` if your backend runs on a custom host.

## Run Locally

### Backend
```
cd backend
npm install
npm run seed
npm run dev
```

### Frontend
```
cd frontend
npm install
npm run dev
```

Default ports:
- Backend: `http://localhost:4000`
- Frontend: `http://localhost:5173`

## Seeded Admin
- Email: `admin@orderofdice.in`
- Password: `Admin123!`

## API (Quick Reference)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/events`
- `GET /api/games`
- `GET /api/cafes`
- `GET /api/community/testimonials`
- `GET /api/community/stats`
- `POST /api/bookings` (auth required)
- `GET /api/bookings` (auth required)

## Admin / Content Management
The API is structured so an admin dashboard can create and manage:
- Events (date/time/location/featured games)
- Games (difficulty, players, description)
- Partner cafes
- Bookings

## Deployment Notes
1. Host the backend (Render/Railway/Vercel serverless or VPS).
2. Host the frontend (Vercel/Netlify).
3. Set `VITE_API_BASE_URL` in the frontend to the deployed backend URL.

## Roadmap Ideas
- Membership plans
- Player matchmaking
- Tournament leaderboards
- Payment gateway integration

## License
Private project (no license specified).
