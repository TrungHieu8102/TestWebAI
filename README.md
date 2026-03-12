# LUXE ATELIER

Luxury-inspired fashion ecommerce built on Next.js with full production support.

## Stack

- Next.js 16 App Router
- Tailwind CSS v4
- Prisma ORM + PostgreSQL
- Cookie-based session auth (HMAC-signed, httpOnly)
- Zustand cart state
- Persistent order capture (Order + OrderItem in DB)

## Features

- Editorial homepage
- Product listing with search, category filter, and sort
- Product detail pages
- Client-side cart (Zustand)
- Auth: register, login, logout
- Checkout with real order persistence (no payment processor — captures name, address, cart items, total)
- Admin dashboard: product CRUD, user management (roles, active/disabled)
- Seeded catalog and demo accounts

---

## Local development setup

### 1. Copy env file

```bash
cp .env.example .env
```

Edit `.env` and set `DATABASE_URL` to your local Postgres instance:

```
DATABASE_URL="postgresql://user:password@localhost:5432/luxe_fashion"
SESSION_SECRET="any-long-random-string-for-local"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Push schema + seed

```bash
npx prisma db push       # creates/updates tables (no migration files needed for first deploy)
npx prisma db seed       # seeds 6 products + admin and customer accounts
```

Or using the npm scripts:

```bash
npm run prisma:push
npm run prisma:seed
```

### 4. Start dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Vercel deployment

### Required environment variables

Set these in **Vercel → Project → Settings → Environment Variables**:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string (see below) |
| `SESSION_SECRET` | Random 32-byte hex string for cookie signing |

Generate `SESSION_SECRET`:
```bash
openssl rand -hex 32
```

### Recommended Postgres provider: Neon

1. Create a free project at [neon.tech](https://neon.tech)
2. Copy the **connection string** (pooled URL, `?sslmode=require` included)
3. Paste it as `DATABASE_URL` in Vercel

### First deploy steps (after pushing code to GitHub/Vercel)

1. Set env vars in Vercel dashboard
2. Trigger a deploy (or push to main)
3. Run schema migration via Vercel CLI or Neon console:
   ```bash
   # From your local machine with production DATABASE_URL set:
   DATABASE_URL="<prod-url>" npx prisma db push
   DATABASE_URL="<prod-url>" npx prisma db seed
   ```
4. The app is live — admin login works, products load from DB, orders are persisted

### Build command (already configured in package.json)

```
prisma generate && next build
```

Vercel picks this up automatically from the `build` script.

---

## Seed accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@luxeatelier.demo` | `Admin123!` |
| Customer | `customer@luxeatelier.demo` | `User123!` |

---

## API routes

| Method | Path | Auth |
|---|---|---|
| POST | `/api/auth/register` | — |
| POST | `/api/auth/login` | — |
| POST | `/api/auth/logout` | — |
| GET | `/api/products` | — |
| POST | `/api/products` | Admin |
| GET | `/api/products/:id` | — |
| PUT | `/api/products/:id` | Admin |
| DELETE | `/api/products/:id` | Admin |
| POST | `/api/checkout` | Logged-in user |
| GET | `/api/admin/users` | Admin |
| POST | `/api/admin/users` | Admin |
| PATCH | `/api/admin/users/:id` | Admin |

---

## Notes

- No payment processor is wired. Checkout captures order data (customer info + cart items) to the database. Add Stripe later by extending the checkout route.
- Product images use Unsplash URLs. For production, host images via Cloudinary or similar.
- `prisma db push` is used instead of `prisma migrate` for simplicity. For a team workflow with migration history, switch to `prisma migrate dev` / `prisma migrate deploy`.
