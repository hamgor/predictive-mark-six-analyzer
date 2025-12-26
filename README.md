# Cloudflare Workers React Template

A production-ready full-stack application template built with React, shadcn/ui, Tailwind CSS, and powered by Cloudflare Workers. Features a type-safe TypeScript backend using Hono for API routing and Durable Objects for scalable, multi-tenant state management (users, chats, etc.).

**[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/hamgor/predictive-mark-six-analyzer)**

## ✨ Key Features

- **Full-Stack TypeScript**: End-to-end type safety across frontend and backend.
- **React Frontend**: Vite-powered React 18 app with React Router, Tanstack Query, and shadcn/ui components.
- **Modern UI**: Tailwind CSS with custom design system, dark mode, animations, and responsive design.
- **Cloudflare Workers Backend**: Hono routing, CORS, error handling, and dynamic module loading.
- **Durable Objects**: Efficient multi-entity storage (e.g., Users, ChatBoards) sharing a single DO class with indexing for listings.
- **Hot Reload**: Seamless development with Vite dev server proxying to Workers.
- **Production-Ready**: Includes error reporting, logging, health checks, and optimized builds.
- **Scalable APIs**: CRUD operations for entities with pagination, seeding, and concurrent-safe mutations.
- **Demo Data**: Pre-seeded mock users, chats, and messages for instant testing.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Lucide React, Tanstack Query, React Router, Sonner (toasts), Framer Motion.
- **Backend**: Cloudflare Workers, Hono, Durable Objects, TypeScript.
- **Tools**: Bun (package manager), Wrangler (CLI), ESLint, Tailwind CSS Animate.
- **Deployment**: Cloudflare Workers (free tier supported).

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh/) installed.
- [Cloudflare Account](https://dash.cloudflare.com/) with Wrangler CLI: `bunx wrangler login`.
- Optional: Cloudflare API token for deployments.

### Installation
```bash
bun install
```

### Development
```bash
bun dev
```
- Opens at `http://localhost:3000` (or `$PORT`).
- Backend APIs at `/api/*`.
- Hot reload enabled for frontend and backend.

### Build for Production
```bash
bun build
```
Output in `dist/` for Workers Assets.

## 📖 Usage

### API Endpoints
Test with `curl` or browser:

```bash
# Health check
curl http://localhost:3000/api/health

# List users (paginated)
curl "http://localhost:3000/api/users?limit=10"

# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe"}'

# List chats
curl http://localhost:3000/api/chats

# Get chat messages
curl http://localhost:3000/api/chats/c1/messages

# Send message
curl -X POST http://localhost:3000/api/chats/c1/messages \
  -H "Content-Type: application/json" \
  -d '{"userId": "u1", "text": "Hello!"}'
```

### Customizing
- **Frontend**: Edit `src/pages/HomePage.tsx` and components in `src/components/`.
- **Backend Entities**: Extend `IndexedEntity` in `worker/entities.ts`.
- **API Routes**: Add to `worker/user-routes.ts`.
- **Sidebar**: Customize `src/components/app-sidebar.tsx`.

Seed data auto-populates on first API call.

## 🔧 Development Workflow

1. **Type Generation**: `bun cf-typegen` (updates Worker types).
2. **Lint**: `bun lint`.
3. **Preview Build**: `bun preview`.
4. **Add shadcn Components**: `bunx shadcn-ui@latest add <component>`.

Paths are aliased: `@/*` → `src/*`, `@shared/*` → `shared/*`.

## 🚀 Deployment

Deploy to Cloudflare Workers in one command:

```bash
bun run deploy
```

Or manually:
```bash
bun build
wrangler deploy
```

**Custom Domain**: Update `wrangler.jsonc` and run `wrangler deploy`.

**[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/hamgor/predictive-mark-six-analyzer)**

### Environment Variables
None required. Durable Objects use Cloudflare's global SQLite.

## 🤝 Contributing

1. Fork and clone.
2. `bun install`.
3. `bun dev` for local testing.
4. Add features to `worker/user-routes.ts` or frontend.
5. Submit PR.

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

## 🙌 Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [shadcn/ui](https://ui.shadcn.com/)
- Questions? Open an issue.

Built with ❤️ for Cloudflare Workers.