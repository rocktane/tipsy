# Tipsy

A tips & tutorials repository built with TanStack Start, using Baserow as a headless CMS.

## Getting Started

```bash
bun install
bun run dev
```

The app will be available at http://localhost:3000

## Environment Variables

Create a `.env` file with:

```env
# Baserow (required)
BASEROW_TOKEN=your_baserow_token
BASEROW_DB=your_database_id
TIPS_TABLE_ID=your_tips_table_id

# Admin Auth (required for /admin)
ADMIN_PASSWORD=your_admin_password
SESSION_SECRET=a_random_32_character_string
```

## Baserow Setup

This project uses [Baserow](https://baserow.io) as a headless CMS for content management.

### Tips Table Structure

Create a table named `tips` with the following fields:

| Field | Type | Description |
|-------|------|-------------|
| title | Single line text | Tip title |
| excerpt | Long text | Short summary |
| content | Long text | Full content (markdown) |
| slug | Single line text | URL identifier |
| URL | URL | External resource link |
| category | Multiple select | Categories (e.g., category-1, dev, design) |
| tags | Multiple select | Tags for the tip |
| likes | Number | Like count |
| published_at | Date | Publication date |
| cover_image | URL | Cover image URL |

### Getting Your Token

1. Go to Baserow → Settings → Database tokens
2. Create a new token with read/write access to your tables
3. Copy the token to your `.env` file

## Admin Panel

Access the admin panel at `/admin/login`. Use the password defined in `ADMIN_PASSWORD`.

Features:
- View all tips
- Create new tips
- Edit existing tips
- Delete tips

## Building For Production

```bash
bun run build
```

## Scripts

```bash
bun run dev          # Start dev server
bun run build        # Build for production
bun run preview      # Preview production build
bun run test         # Run tests with Vitest
bun run lint         # Lint with Biome
bun run format       # Format with Biome
bun run check        # Full Biome check
```

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start)
- **Routing**: [TanStack Router](https://tanstack.com/router) (file-based)
- **CMS**: [Baserow](https://baserow.io) (REST API)
- **Styling**: [Tailwind CSS](https://tailwindcss.com) v4
- **UI**: [shadcn/ui](https://ui.shadcn.com)
- **Testing**: [Vitest](https://vitest.dev)
- **Linting**: [Biome](https://biomejs.dev)

## Adding shadcn Components

```bash
bunx shadcn@latest add button
```

## File Structure

```
src/
├── lib/
│   ├── baserow/          # Baserow API client and server functions
│   │   ├── client.ts     # HTTP client
│   │   ├── types.ts      # TypeScript types
│   │   ├── tips.ts       # Tips CRUD operations
│   │   └── categories.ts # Category definitions
│   └── auth/
│       └── session.ts    # Admin session management
├── routes/
│   ├── __root.tsx        # Root layout
│   ├── index.tsx         # Home page
│   └── admin/            # Admin routes
│       ├── index.tsx     # Dashboard
│       ├── login.tsx     # Login page
│       ├── tips.new.tsx  # Create tip
│       └── tips.$id.tsx  # Edit tip
└── components/
    └── Header.tsx        # Site header
```
