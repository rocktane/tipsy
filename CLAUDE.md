# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Tipsy is a repository for storing and sharing tips, tutorials, and useful links. It serves as a playground for testing TanStack Start as a full-stack React framework.

## Commands

```bash
# Development
bun run dev          # Start dev server (port 3000)
bun run build        # Build for production
bun run preview      # Preview production build
bun run test         # Run tests with Vitest

# Code Quality
bun run lint         # Lint with Biome
bun run format       # Format with Biome
bun run check        # Full Biome check

# Database (Drizzle + PostgreSQL)
bun run db:generate  # Generate migrations
bun run db:migrate   # Run migrations
bun run db:push      # Push schema to database
bun run db:studio    # Open Drizzle Studio UI

# Add shadcn components
bunx shadcn@latest add <component>
```

## Architecture

### File-Based Routing (`src/routes/`)
- `__root.tsx` - Root layout (HTML shell, devtools, Header)
- `index.tsx` - Home page
- Files map to URL paths (e.g., `demo/drizzle.tsx` → `/demo/drizzle`)
- `$param` syntax for dynamic segments (e.g., `strapi.$articleId.tsx`)
- `api.*.ts` files define API endpoints

### Server Functions
Use `createServerFn()` from `@tanstack/react-start` for type-safe server-side operations:
```tsx
const myServerFn = createServerFn({ method: "GET" })
  .validator((input: string) => input)
  .handler(async ({ data }) => { /* runs on server */ });
```

### Database Layer (`src/db/`)
- `schema.ts` - Drizzle ORM schema definitions
- `index.ts` - PostgreSQL connection using `DATABASE_URL` env var
- Access via `db.query.*` or `db.insert()`/`db.select()`

### Data Fetching Patterns
- **Route loaders**: Fetch data before render via `loader` option in route definition
- **React Query**: `useQuery`/`useMutation` for client-side fetching with caching
- Provider setup in `src/integrations/tanstack-query/`

### UI Components (`src/components/`)
- Uses shadcn/ui (New York style) with Tailwind CSS v4
- `cn()` utility in `src/lib/utils.ts` for class merging

## Conventions

- **Path alias**: `@/*` resolves to `./src/*`
- **Formatting**: Biome with double quotes, tab indentation
- **Demo files**: Files prefixed with `demo` are examples and can be deleted
- **Environment variables**: `DATABASE_URL`, `VITE_STRAPI_URL`
