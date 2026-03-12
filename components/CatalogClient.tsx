"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Product } from "@prisma/client";
import { ProductGrid } from "@/components/Storefront";

export function CatalogClient({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "All";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("featured");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filtered = useMemo(() => {
    const list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        `${p.name} ${p.description} ${p.material} ${p.color}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "newest") return [...list].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, query, category, sort]);

  return (
    <div className="space-y-8">
      <div className="card grid gap-4 p-6 md:grid-cols-[2fr_1fr_1fr]">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, materials, colors..."
          className="rounded-full border border-black/10 px-4 py-3 outline-none"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-full border border-black/10 px-4 py-3">
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-black/10 px-4 py-3">
          <option value="featured">Featured</option>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
      <ProductGrid products={filtered} />
      {filtered.length === 0 && <p className="text-sm text-black/60">No products match your filters.</p>}
    </div>
  );
}
