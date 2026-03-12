import { AdminClient } from "@/components/AdminClient";
import { getProducts } from "@/lib/data";
export default async function AdminPage(){ const products = await getProducts(); return <section className="space-y-6"><div><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Admin</p><h1 className="mt-2 text-4xl font-semibold">Catalog management</h1></div><AdminClient initialProducts={products} /></section>; }
