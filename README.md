# Finora Analytics

Dashboard financiero full stack premium para portfolio profesional.

## Stack

- Next.js 15, React, TypeScript
- TailwindCSS, Framer Motion, GSAP, Lenis
- Prisma ORM, PostgreSQL, NextAuth/Auth.js, Zod
- React Query, Zustand, Recharts, React Three Fiber

## Setup local

```bash
npm install
cp .env.example .env
npm run db:generate
npm run dev
```

Open `http://localhost:3000`.

## PostgreSQL

Finora uses PostgreSQL by design. If Docker is installed:

```bash
docker compose up -d
npm run db:generate
npm run db:push
npm run db:seed
```

Demo user after seed:

```text
camila@finora.dev
Finora2026!
```

If you use Supabase, Neon or Railway, replace `DATABASE_URL` and `DIRECT_URL` in `.env`, then run:

```bash
npm run db:push
npm run db:seed
```

For Supabase:

```text
DATABASE_URL="Transaction pooler URI"
DIRECT_URL="Direct connection URI"
```
