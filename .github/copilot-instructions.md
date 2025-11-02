# Copilot instructions for eGov Papua

Quick, focused guidance for AI coding agents working in this repository.

1) Big picture
- This is a Next.js 16 app using the App Router pattern. Main app UI lives in `app/` and reusable UI lives in `components/`.
- The backend is implemented with Next-style route handlers located under `api/.../route.ts` (e.g. `api/lead/route.ts`, `api/auth/[...nextauth]/route.ts`).
- PostgreSQL is used via Prisma: schema at `prisma/schema.prisma` and the canonical Prisma client is exported from `lib/prisma.ts` (singleton pattern). Avoid creating new PrismaClient instances.
- Auth: NextAuth with CredentialsProvider is configured in `lib/auth.ts`. Middleware `middleware.ts` re-uses `next-auth/middleware` to protect `/admin/*` routes.

2) Key workflows & commands (use these exactly)
- Install: `npm install` (project uses Node 18+).  
- Dev: `npm run dev` (starts Next dev server).  
- Build: `npm run build` and `npm run start` for production.  
- Prisma: `npm run prisma:generate` and `npm run prisma:migrate -- --name init`.  
- Seed: `npm run prisma:seed` (runs `prisma/seed.ts`).  
- Note: `postinstall` runs `prisma generate` so CI/Vercel will have client generated after install.

3) Environment variables to know
- `DATABASE_URL` — required for Prisma and migrations (`.env.local` in README).  
- `NEXTAUTH_SECRET` — used by NextAuth (see `lib/auth.ts`).

4) Project-specific conventions
- Routes: API endpoints use file-based route handlers under `api/.../route.ts`. When adding endpoints, follow the same `route.ts` handler shape.  
- Prisma client: import `{ prisma } from "lib/prisma"` (singleton exported) instead of `new PrismaClient()` to avoid connection explosion in dev.  
- Client vs Server components: components that use browser APIs or hooks include `"use client"` (see `components/LeadForm.tsx`). Keep server-only code (Prisma, NextAuth server helpers) out of client modules.
- Forms/API contract: `components/LeadForm.tsx` posts JSON to `/api/lead` — new handlers must accept JSON body shaped like `{ name,email,phone,organization,pkg,message,source }` and return appropriate HTTP statuses.
- Authentication: middleware protects `/admin/*` and NextAuth is configured to return JWT sessions (`session.strategy = "jwt"`). Tokens include `role` and `id` fields (see `lib/auth.ts`). Pages that require admin access should rely on middleware or server-side session checks.

5) Data models (quick reference)
- `prisma/schema.prisma` defines `User`, `Lead`, and `Portfolio`.  
- Lead fields: `name`, `email`, `phone`, `message?`, `pkg` (enum: `STANDARD|PROFESSIONAL|CUSTOM`), `status` (enum). Use these exact names when reading/writing rows.

6) Examples & common edits
- Add an API route: create `api/myfeature/route.ts` exporting HTTP method handlers. Import `prisma` from `lib/prisma.ts` for DB access. Follow error handling style used in existing handlers (throw/return appropriate status).  
- Add a client form: use `"use client"`, post JSON to `/api/...`, and show success/error UI like `LeadForm.tsx`.  
- Protect pages: either rely on `middleware.ts` for `/admin/*` or use NextAuth server helpers to check session on server components.

7) Styling & UI
- Tailwind CSS v4 is used and global styles live in `app/globals.css`. Components use utility classes and prefer rounded-xl / gradients. Follow existing naming and spacing for consistency.

8) Tests / Lint / Builds
- Lint: `npm run lint` uses the repo's ESLint config.  
- There are no dedicated unit tests in the repo; be conservative with changes and test in `npm run dev` locally.  

9) Where to look for examples
- Authentication flow: `lib/auth.ts` + `api/auth/[...nextauth]/route.ts` (route handler).  
- Prisma usage: `lib/prisma.ts`, `prisma/schema.prisma`, and `api/admin/leads/route.ts` (see existing lead endpoints).  
- Form + client components: `components/LeadForm.tsx`, pages using it: `app/contact/page.tsx` (and `app/page.tsx`).

10) Do NOT change
- Don’t instantiate Prisma without reusing `lib/prisma.ts`.  
- Keep `middleware.ts` matcher in sync if changing protected admin paths.

If any part of this file is unclear or you want more examples (specific API route, session-check snippet, or Prisma query patterns), tell me which area to expand and I will iterate.
