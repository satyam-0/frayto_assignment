# Session Backend (MVC - Express + MongoDB)

This project is organized using an MVC pattern:
- `models/` — Mongoose schemas
- `views/` — Response serializers (API views)
- `controllers/` — Request handlers (use services/models)
- `routes/` — Route definitions
- `services/` — Business logic (optional layer)
- `middlewares/` — Express middlewares

Endpoints:
- POST /api/v1/sessions
- GET  /api/v1/sessions


curl -X POST http://localhost:3000/api/v1/sessions -H "Content-Type: application/json" -H "x-user-id: user123" -d "{\"title\":\"Evening High Intensity Training\",\"date\":\"2025-03-10T18:00:00.000Z\",\"durationMinutes\":90,\"intensity\":\"high\",\"players\":[\"p1\",\"p3\",\"p7\"]}"


curl "http://localhost:3000/api/v1/sessions?page=1&limit=10" -H "x-user-id: user123"

curl "http://localhost:3000/api/v1/sessions?q=morning" -H "x-user-id: user123"

curl "http://localhost:3000/api/v1/sessions?playerId=p3" -H "x-user-id: user123"



## Quick start
1. Copy `.env.example` to `.env`
2. Install: `npm ci`
3. Start (local Mongo required): `npm start`
4. Or use Docker Compose: `docker-compose up --build`

## Troubleshooting
- If `npm start` crashes, check `MONGO_URI` in `.env` and ensure Mongo is reachable.
- If tests fail, ensure no other Mongo on same port, or let tests use `mongodb-memory-server` (they set env automatically).
- For immediate local dev, use `docker-compose up --build` to bring up Mongo + app.