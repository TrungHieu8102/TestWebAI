import { Suspense } from "react";
import { CatalogClient } from "@/components/CatalogClient";
import { getProducts } from "@/lib/data";

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Shop all</p>
        <h1 className="mt-2 text-4xl font-semibold">Discover the collection</h1>
        <p className="mt-2 max-w-2xl text-sm text-black/60">Search, sort, and filter through our premium fashion catalog.</p>
      </div>
      <Suspense>
        <CatalogClient products={products} />
      </Suspense>
    </section>
  );
}
