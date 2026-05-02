# Collaborative Team Hub

A production-ready monorepo architecture using Turborepo for a full-stack team collaboration platform.

## Tech Stack

### Frontend
- **Next.js** 14 (App Router, JavaScript)
- **Tailwind CSS** for styling
- **Zustand** for state management

### Backend
- **Node.js** with **Express.js**
- **Prisma** + **PostgreSQL** for database
- **TypeScript** for type safety

---

## Complete Folder Tree

```
collaborative-team-hub/
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore patterns
├── package.json                    # Root workspace config
├── turbo.json                      # Turborepo configuration
│
├── apps/
│   ├── frontend/                   # Next.js 14 (App Router, JavaScript)
│   │   ├── src/
│   │   │   ├── app/                # Next.js app pages
│   │   │   │   ├── globals.css     # Tailwind imports
│   │   │   │   ├── layout.js       # Root layout
│   │   │   │   └── page.js         # Home page
│   │   │   ├── components/        # React components
│   │   │   ├── store/              # Zustand stores
│   │   │   │   └── useAppStore.js  # Example store
│   │   │   └── lib/                # Utility libraries
│   │   ├── public/                 # Static assets
│   │   ├── next.config.js          # Next.js config
│   │   ├── tailwind.config.js      # Tailwind CSS config
│   │   ├── postcss.config.js       # PostCSS config
│   │   ├── tsconfig.json           # TypeScript config
│   │   └── package.json            # Frontend dependencies
│   │
│   └── backend/                    # Express + Prisma + TypeScript
│       ├── src/
│       │   ├── app.ts              # Express app configuration
│       │   ├── server.ts           # Server entry point
│       │   ├── config/             # App configuration
│       │   │   ├── database.ts     # Prisma client
│       │   │   └── index.ts        # Config exports
│       │   ├── middleware/         # Express middleware
│       │   │   ├── authenticate.ts # JWT auth middleware
│       │   │   └── errorHandler.ts# Error handling
│       │   ├── modules/            # Modular architecture
│       │   │   ├── auth/           # Authentication module
│       │   │   │   ├── controller.ts
│       │   │   │   ├── service.ts
│       │   │   │   ├── route.ts
│       │   │   │   └── validation.ts
│       │   │   ├── workspace/      # Workspace module
│       │   │   │   ├── controller.ts
│       │   │   │   ├── service.ts
│       │   │   │   ├── route.ts
│       │   │   │   └── validation.ts
│       │   │   ├── goal/           # Goal module
│       │   │   │   ├── controller.ts
│       │   │   │   ├── service.ts
│       │   │   │   ├── route.ts
│       │   │   │   └── validation.ts
│       │   │   ├── actionItem/     # Action item module
│       │   │   │   ├── controller.ts
│       │   │   │   ├── service.ts
│       │   │   │   ├── route.ts
│       │   │   │   └── validation.ts
│       │   │   ├── announcement/   # Announcement module
│       │   │   │   ├── controller.ts
│       │   │   │   ├── service.ts
│       │   │   │   ├── route.ts
│       │   │   │   └── validation.ts
│       │   │   └── analytics/     # Analytics module
│       │   │       ├── controller.ts
│       │   │       ├── service.ts
│       │   │       ├── route.ts
│       │   │       └── validation.ts
│       │   ├── utils/              # Utility functions
│       │   │   └── apiResponse.ts
│       ├── prisma/
│       │   └── schema.prisma       # Database schema
│       ├── tsconfig.json           # TypeScript config
│       └── package.json            # Backend dependencies
│
└── packages/
    ├── ui/                         # Shared UI components
    │   ├── src/
    │   │   └── index.ts           # Component exports
    │   └── package.json
    ├── eslint-config/             # Shared ESLint config
    │   └── index.js
    └── typescript-config/         # Shared TypeScript config
        └── base.json
```

---

## Architecture Summary

| Folder | Purpose |
|--------|---------|
| `apps/frontend` | Next.js 14 with App Router, Tailwind, Zustand |
| `apps/backend` | Express + Prisma + TypeScript modular API |
| `packages/ui` | Shared React components across apps |
| `packages/eslint-config` | Shared ESLint rules |
| `packages/typescript-config` | Shared TypeScript base config |

### Backend Modular Architecture

Each module in `src/modules/` follows a consistent 4-layer pattern:

- **controller.ts** - HTTP layer handling requests/responses
- **service.ts** - Business logic and data operations
- **route.ts** - Express router configuration
- **validation.ts** - Zod schemas for request validation

---

## Quick Start Commands

### Installation

```bash
# Install all dependencies
npm install
```

### Database Setup

```bash
# Navigate to backend
cd apps/backend

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Run migrations
npm run db:migrate

# Open Prisma Studio (optional)
npm run db:studio
```

### Development

```bash
# Run all apps in monorepo
npm run dev

# Or run individually:
cd apps/frontend && npm run dev   # http://localhost:3000
cd apps/backend && npm run dev    # http://localhost:4000
```

### Build

```bash
# Build all apps
npm run build

# Build specific app
cd apps/frontend && npm run build
cd apps/backend && npm run build
```

### Code Quality

```bash
# Format code
npm run format

# Lint all apps
npm run lint

# Clean build artifacts
npm run clean
```

---

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/teamhub"

# Auth
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"

# Frontend
NEXT_PUBLIC_API_URL="http://localhost:4000/api"

# Backend
PORT=4000
NODE_ENV="development"
```

---

## Project Structure

```
apps/
├── frontend/          # Next.js frontend application
│   ├── src/
│   │   ├── app/      # App Router pages
│   │   ├── components/ # Reusable React components
│   │   ├── store/    # Zustand state management
│   │   └── lib/      # Utility functions
│   └── public/       # Static assets
│
└── backend/          # Express API server
    ├── src/
    │   ├── app.ts    # Express app configuration
    │   ├── server.ts # HTTP server entry
    │   ├── config/   # App configuration
    │   ├── middleware/ # Express middleware
    │   ├── modules/  # Feature modules
    │   └── utils/    # Helper functions
    └── prisma/       # Database schema

packages/             # Shared packages
├── ui/              # Shared UI components
├── eslint-config/   # ESLint configuration
└── typescript-config/ # TypeScript configuration
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start all apps in development mode |
| `npm run build` | Build all apps for production |
| `npm run lint` | Lint all code |
| `npm run format` | Format code with Prettier |
| `npm run clean` | Clean build artifacts |

---

## License

MIT