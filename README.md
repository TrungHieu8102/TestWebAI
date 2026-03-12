# LUXE ATELIER

Luxury-inspired fashion ecommerce demo built as a self-contained local project.

## Stack
- Next.js App Router
- Tailwind CSS v4
- Prisma ORM
- SQLite
- Zustand cart state

## Included
- Editorial homepage
- Product listing with search, category filter, and sort
- Product detail pages
- Client-side cart
- Demo checkout form
- Admin dashboard for local catalog management
- Product CRUD API routes with Prisma
- Seeded sample products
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

## API
- `GET /api/products`
- `POST /api/products`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

## Notes
- Mock local admin only; no real auth is wired in.
- On Vercel/deployed demo environments, catalog write actions are intentionally disabled.
- Checkout is a demo form only.
- Catalog is luxury-inspired and does not imply counterfeit goods.
- Product photos use remote Unsplash URLs.
