# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Tipsy is a repository for storing and sharing tips, tutorials, and useful links. It uses TanStack Start as a full-stack React framework with Baserow as a headless CMS.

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

# Add shadcn components
bunx shadcn@latest add <component>
```

## Architecture

### File-Based Routing (`src/routes/`)
- `__root.tsx` - Root layout (HTML shell, devtools, Header)
- `index.tsx` - Home page (fetches tips from Baserow)
- `admin/` - Admin routes (protected)
  - `login.tsx` - Admin login
  - `index.tsx` - Dashboard
  - `tips.new.tsx` - Create tip
  - `tips.$id.tsx` - Edit tip

### Baserow Integration (`src/lib/baserow/`)
Content is managed via [Baserow](https://baserow.io) REST API:

- `client.ts` - HTTP client with fetch
- `types.ts` - TypeScript types for Baserow responses
- `tips.ts` - Server functions for tips CRUD
- `categories.ts` - Category definitions and helpers

**API Pattern:**
```ts
import { createServerFn } from "@tanstack/react-start";

export const getTips = createServerFn({ method: "GET" }).handler(async () => {
  const data = await baserowFetch<BaserowResponse<BaserowTip>>(TIPS_TABLE_ID);
  return data.results.map(transformTip);
});
```

**Baserow API:**
- Base URL: `https://api.baserow.io/api/database/rows/table/{table_id}/`
- Auth: `Authorization: Token {BASEROW_TOKEN}`
- Always use `?user_field_names=true` for readable field names

### Authentication (`src/lib/auth/`)
Simple password-based admin authentication:
- `session.ts` - Server function for password validation (`login`)
- Client uses localStorage (`tipsy-admin-session`) to track login state
- Password stored in `ADMIN_PASSWORD` env var, verified server-side

### Data Fetching Patterns
- **Route loaders**: Fetch data before render via `loader` option
- **Server functions**: `createServerFn()` for type-safe server operations

### UI Components (`src/components/`)
- Uses shadcn/ui (New York style) with Tailwind CSS v4
- `cn()` utility in `src/lib/utils.ts` for class merging

## Environment Variables

```env
# Baserow
BASEROW_TOKEN=xxx        # Database token from Baserow settings
BASEROW_DB=xxx           # Database ID
TIPS_TABLE_ID=xxx        # Tips table ID

# Admin Auth
ADMIN_PASSWORD=xxx       # Admin password
SESSION_SECRET=xxx       # 32+ character secret for sessions
```

## Baserow Table Schema

### Tips Table
| Field | Type | Maps to |
|-------|------|---------|
| title | Single line text | tip.title |
| excerpt | Long text | tip.excerpt |
| content | Long text | tip.content |
| slug | Single line text | tip.slug |
| URL | URL | tip.url |
| category | Multiple select | tip.categorySlugs[] |
| tags | Multiple select | tip.tags[] |
| likes | Number | tip.likes |
| published_at | Date | tip.publishedAt |
| cover_image | URL | tip.coverImage |

### Category Mapping
Categories are defined in `src/lib/baserow/categories.ts` with icons and colors.
Baserow category values must match the `slug` field (e.g., "category-1", "dev", "design").

## Conventions

- **Path alias**: `@/*` resolves to `./src/*`
- **Formatting**: Biome with double quotes, tab indentation
- **Server functions**: Use `createServerFn({ method: "GET" | "POST" }).handler()`
- **Protected routes**: Check `isLoggedIn` from loader and redirect to `/admin/login`
