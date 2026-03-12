import Link from "next/link";
import { getFeaturedProducts } from "@/lib/data";
import { ProductGrid } from "@/components/Storefront";

export default async function Home() {
  const products = await getFeaturedProducts();
  return (
    <div className="space-y-16">
      <section className="card overflow-hidden bg-[radial-gradient(circle_at_top,rgba(184,145,87,.18),transparent_42%)] px-8 py-16 md:px-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Spring / Summer Edit</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight md:text-7xl">Quiet luxury pieces with runway energy.</h1>
            <p className="max-w-xl text-base text-black/60 md:text-lg">A curated selection of luxury-inspired fashion with editorial styling, full cart and checkout, and an admin dashboard.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black">Shop the collection</Link>
              <Link href="/admin" className="rounded-full border border-black px-6 py-3 text-sm font-medium hover:border-[var(--gold)] hover:text-[var(--gold)]">Open admin dashboard</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: "Outerwear", desc: "Blazers & coats" },
              { label: "Dresses", desc: "Evening & day" },
              { label: "Bags", desc: "Leather goods" },
              { label: "Shoes", desc: "Loafers & heels" },
              { label: "Bottoms", desc: "Trousers & skirts" },
              { label: "Accessories", desc: "Scarves & more" },
            ].map(({ label, desc }) => (
              <Link
                key={label}
                href={`/products?category=${label}`}
                className="rounded-[20px] bg-white px-5 py-4 transition hover:bg-[var(--gold)]/10 hover:ring-1 hover:ring-[var(--gold)]"
              >
                <p className="font-semibold text-black">{label}</p>
                <p className="mt-0.5 text-black/50">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Featured edit</p>
            <h2 className="mt-2 text-3xl font-semibold">Investment pieces, curated for you.</h2>
          </div>
          <Link href="/products" className="text-sm underline">View all products</Link>
        </div>
        <ProductGrid products={products} />
      </section>
    </div>
  );
}
