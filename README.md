# LUXE ATELIER

Luxury-inspired fashion ecommerce demo built as a self-contained local project.

## Stack
- Next.js App Router
- Tailwind CSS v4
- Prisma ORM
- SQLite for local development (easily swappable to Postgres for production)
- Cookie-based auth with role-based admin access
- Zustand cart state

## Included
- Editorial homepage
- Product listing with search, category filter, and sort
- Product detail pages
- Client-side cart
- Auth: register, login, logout
- Demo checkout gated behind login
- Admin dashboard for product management
- Admin user management with roles and account status
- Product CRUD API routes with Prisma
- Seeded sample products + demo users
- Responsive UI

## Setup
1. Copy env file:
   ```powershell
   copy .env.example .env
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create database + Prisma client:
   ```powershell
   npm run prisma:generate
   npm run prisma:push
   npm run prisma:seed
   ```
4. Start dev server:
   ```powershell
   npm run dev
   ```
5. Open http://localhost:3000

## Demo accounts
- Admin: `admin@luxeatelier.demo` / `Admin123!`
- User: `customer@luxeatelier.demo` / `User123!`

## API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/products`
- `POST /api/products` (admin)
- `GET /api/products/:id`
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `GET /api/admin/users` (admin)
- `POST /api/admin/users` (admin)
- `PATCH /api/admin/users/:id` (admin)

## Notes
- This repo currently uses SQLite so local development is frictionless.
- For full write-safe Vercel production, switch `DATABASE_URL` to managed Postgres and update Prisma datasource provider to `postgresql`.
- Checkout is a demo form only.
- Product photos use remote Unsplash URLs.
