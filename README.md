# React Router Frontend Template

A production-ready React Router frontend template designed for easy customization and connection to different backends (Node.js, Express, PostgreSQL, MongoDB, etc.). Uses atomic design, Tailwind CSS, shadcn/ui, and includes an AI agent workflow for coordinated development.

## Purpose

- Build frontends that connect to any REST API via a backend-agnostic layer.
- Enforce atomic design (ui, molecules, organisms, templates, routes).
- Follow SOLID and DRY principles with a clear project structure.
- Use AI agents for planning, implementation, and review.

## Features

- React Router 7 with TypeScript
- Atomic design structure (ui as atoms, routes as pages)
- Backend-agnostic API layer (axios, configurable base URL)
- Tailwind CSS and shadcn/ui only
- TanStack Query for server state, Zustand for client state
- AI agent workflow for task planning and review
- Server-side rendering and HMR

## Tech Stack

- React Router 7, React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui (Radix primitives)
- axios, @tanstack/react-query, zustand

## Project Structure

```
app/
├── components/
│   ├── molecules/     # Composed from ui (atoms)
│   ├── organisms/     # Complex sections with logic
│   ├── templates/     # Page layouts
│   └── ui/            # shadcn primitives (atoms)
├── hooks/             # Shared React hooks
├── lib/
│   ├── api/           # Backend-agnostic API layer
│   │   ├── client.ts  # Axios instance
│   │   ├── types.ts   # Shared API types
│   │   └── users.ts   # Example user API
│   └── utils.ts
├── stores/            # Zustand stores
└── routes/            # Route components (pages)
```

## Getting Started

### Installation

```bash
npm install
```

### Environment

Copy `.env.example` to `.env` and set your API base URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Change this to point to your backend (Node.js, Express + PostgreSQL, etc.). The frontend expects a REST API; ensure your backend exposes matching endpoints and response shapes.

### Development

```bash
npm run dev
```

Application runs at `http://localhost:5173`.

### Build

```bash
npm run build
npm run typecheck
```

## AI Workflow

This template includes a lightweight AI agent workflow for planning, implementation, and review. See [ai/README.md](ai/README.md) for the process overview, example prompts (PP, DEV, SEC, REV, etc.), and [ai/TODO.md](ai/TODO.md) for the task ledger.

### Cursor Rules

Rules in `.cursor/rules/` are project-level instructions Cursor loads automatically. The `ai-workflow.mdc` rule has `alwaysApply: true`, so it is included in every conversation. It maps acronyms (PP, PM, ARCH, DEV, QA, SEC, REV) to agent roles and tells the AI to read the corresponding `ai/` docs before responding. Example: prompt `DEV: implement 008` and the AI will read DEVELOPER.md and TODO.md, then implement task 008.

## Styling

- Tailwind CSS only; no custom CSS unless Tailwind cannot achieve the result.
- shadcn components only for UI primitives; place under `app/components/ui/`.

## Deployment

Deploy the output of `npm run build`:

```
├── package.json
├── package-lock.json
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

The built-in app server is production-ready. Docker and platform-specific deployment (AWS ECS, Vercel, Railway, etc.) follow standard React Router deployment guides.

## Documentation

- [React Router docs](https://reactrouter.com/)
- [ai/README.md](ai/README.md) – AI workflow and usage
- [ai/ARCHITECTURE.md](ai/ARCHITECTURE.md) – Architecture decisions and constraints

## Acknowledgments

The AI agent workflow is adapted from [git-dariel/mongo](https://github.com/git-dariel/mongo) – an Express.js + MongoDB template with a lightweight AI workflow for planning, architecture, and review.
# atomflow
