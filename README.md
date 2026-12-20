# Maven Tech — Corporate B2B Website

Corporate B2B web platform for **Maven Tech Computers Kft**, a Hungary-based software development partner for digital agencies and SMEs.

All UI work strictly follows [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) (**"Structured Intelligence"**).

---

## Repository Structure

```text
.
├── client/                  # Next.js (App Router) + React + TypeScript + Tailwind CSS
│   ├── public/              # Static assets
│   └── src/
│       ├── app/             # Routes, root layout (Inter font), globals.css tokens
│       ├── components/      # Reusable UI primitives
│       ├── sections/        # Page-level sections (Navbar, Hero, Footer, etc.)
│       ├── lib/             # Shared frontend utilities
│       ├── hooks/           # Custom React hooks
│       ├── styles/          # Modular stylesheets
│       ├── types/           # Frontend TypeScript types
│       └── data/            # Structured static content
├── server/                  # Node.js + Express + TypeScript API scaffold
│   ├── .env.example         # Example server environment variables
│   └── src/
│       ├── config/          # Environment loading
│       ├── controllers/     # Route controllers
│       ├── middleware/      # Express middleware
│       ├── models/          # Data models
│       ├── routes/          # API routes
│       ├── services/        # Business logic & integrations
│       ├── utils/           # Backend utilities
│       ├── validators/      # Input validation
│       └── index.ts         # Entrypoint with GET /api/health
├── DESIGN_SYSTEM.md         # Mandatory visual & UI specification
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### 1. Run the Frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

The Next.js app starts at `http://localhost:3000`.

Other useful commands inside `client/`:
- `npm run lint` — Run ESLint
- `npm run build` — Create production build
- `npm run start` — Start production server

### 2. Run the Backend (`server/`)

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The Express API starts at `http://localhost:5000` (configurable via `PORT` in `server/.env`).

Verify the health endpoint:

```bash
curl http://localhost:5000/api/health
```

Other useful commands inside `server/`:
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Compile TypeScript to `server/dist/`
- `npm run start` — Run compiled production server (`node dist/index.js`)
