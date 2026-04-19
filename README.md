<<<<<<< HEAD
# Charging Station Management App

A full-stack EV charging station management system built with React, Vite, TypeScript, Tailwind CSS, Redux Toolkit, Node.js, Express, and PostgreSQL.

## Features

- CRUD APIs for charging stations
- Pagination, search, and status filter
- Backend and frontend validation
- Clean backend architecture with controllers, services, repositories, and routes
- Dashboard with station cards and admin form modal
- Live summary stats that auto-refresh every second
- Conditional status styling for operational and maintenance stations
- Hover animations and loading spinner

## Folder Structure

```text
charging-station-app/
├── src/
│   ├── components/
│   ├── hooks.ts
│   ├── pages/
│   ├── redux/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── server/
│   ├── db/
│   │   └── schema.sql
│   ├── src/
│   │   ├── config/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── .env.example
├── package.json
└── README.md
```

## Setup

### 1. Install dependencies

```bash
npm install
cd server
npm install
```

### 2. Configure environment variables

Create `.env` files from the provided examples.

Root `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Server `.env`

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/charging_station_db
```

### 3. Create the PostgreSQL database

You can run PostgreSQL either locally or via Docker.

#### Option A: Docker (recommended)

From the repo root:

```bash
docker compose up -d
```

This starts PostgreSQL on port `5432` and automatically runs `server/db/schema.sql` on first start.

#### Option B: Local PostgreSQL

Create a database named `charging_station_db`, then run:

```bash
psql -U postgres -d charging_station_db -f server/db/schema.sql
```

### 4. Run the app

From the root:

```bash
npm run dev
```

App URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Available Scripts

Root:

- `npm run dev` - start frontend and backend together
- `npm run client` - start frontend only
- `npm run server` - start backend only
- `npm run build` - build frontend and backend
- `npm run lint` - run ESLint

Server:

- `npm run dev` - start Express server with hot reload
- `npm run build` - compile backend TypeScript
- `npm run start` - run compiled backend

## API Endpoints

Base URL: `http://localhost:5000/api`

- `GET /health`
- `GET /stations?page=1&limit=6&search=bengaluru&status=Operational`
- `GET /stations/summary`
- `GET /stations/:id`
- `POST /stations`
- `PUT /stations/:id`
- `DELETE /stations/:id`

### Station Payload

```json
{
  "stationName": "Central Mall EV Point",
  "address": "Ring Road, Hyderabad",
  "pinCode": "500081",
  "connectorType": "CCS",
  "status": "Operational",
  "imageUrl": "https://example.com/station.jpg",
  "locationLink": "https://maps.google.com/?q=17.4435,78.3772"
}
```

## Validation Rules

- All fields are required
- `pinCode` must be exactly 6 digits
- `imageUrl` must be a valid URL
- `locationLink` must be a valid URL
- `status` must be one of `Operational`, `Maintenance`, or `Inactive`

## Demo Checklist

1. Show dashboard cards and live summary refresh.
2. Create a new charging station.
3. Update an existing station.
4. Delete a station.
5. Search by station name or address.
6. Filter by status.
7. Navigate between pages.
8. Trigger validation errors in the form.
=======
# charging-station-app
EV Charging Station Management App using React, Node.js and PostgreSQL
>>>>>>> f800ca6f7e6fba99c8c861bb22eb4564398b8593
