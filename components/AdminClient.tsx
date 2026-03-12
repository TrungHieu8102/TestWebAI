"use client";

import { FormEvent, useState } from "react";
import { Product } from "@prisma/client";
import { formatCurrency } from "@/lib/utils";

type Payload = {
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  image: string;
  material: string;
  color: string;
  sizes: string;
  inventory: number;
  featured: boolean;
};

const blank: Payload = {
  name: "",
  slug: "",
  category: "",
  description: "",
  price: 0,
  image: "",
  material: "",
  color: "",
  sizes: "XS,S,M",
  inventory: 1,
  featured: false,
};

const isDeployedDemo = process.env.NODE_ENV === "production";
const deployedMessage = "Deployed demo mode: catalog editing is disabled here. Use local development for admin CRUD.";

export function AdminClient({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState(blank);
  const [message, setMessage] = useState(isDeployedDemo ? deployedMessage : "Mock admin mode for local development.");

  async function refresh() {
    const res = await fetch("/api/products", { cache: "no-store" });
    setProducts(await res.json());
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isDeployedDemo) {
      setMessage(deployedMessage);
      return;
    }

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        gallery: [form.image],
        sizes: form.sizes.split(",").map((x) => x.trim()).filter(Boolean),
      }),
    });
    setMessage(res.ok ? "Product created." : "Create failed.");
    if (res.ok) {
      setForm(blank);
      await refresh();
    }
  }

  async function remove(id: number) {
    if (isDeployedDemo) {
      setMessage(deployedMessage);
      return;
    }

    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    setMessage(res.ok ? "Product deleted." : "Delete failed.");
    if (res.ok) await refresh();
  }

  return <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]"><form onSubmit={submit} className="card space-y-4 p-6"><div><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Admin dashboard</p><h1 className="mt-2 text-3xl font-semibold">Manage catalog</h1><p className="mt-2 text-sm text-black/60">{message}</p></div>{[["name","Name"],["slug","Slug"],["category","Category"],["description","Description"],["image","Image URL"],["material","Material"],["color","Color"],["sizes","Sizes (comma separated)"]].map(([k,label])=><input key={k} required placeholder={label} disabled={isDeployedDemo} value={String(form[k as keyof Payload])} onChange={(e)=>setForm((f)=>({...f,[k]:e.target.value}))} className="w-full rounded-full border border-black/10 px-4 py-3 disabled:cursor-not-allowed disabled:bg-black/5" />)}<div className="grid gap-4 md:grid-cols-2"><input required type="number" min={0} step="1" placeholder="Inventory" disabled={isDeployedDemo} value={form.inventory} onChange={(e)=>setForm((f)=>({...f,inventory:Number(e.target.value)}))} className="rounded-full border border-black/10 px-4 py-3 disabled:cursor-not-allowed disabled:bg-black/5"/><input required type="number" min={0} step="0.01" placeholder="Price" disabled={isDeployedDemo} value={form.price} onChange={(e)=>setForm((f)=>({...f,price:Number(e.target.value)}))} className="rounded-full border border-black/10 px-4 py-3 disabled:cursor-not-allowed disabled:bg-black/5"/></div><label className="flex items-center gap-3 text-sm"><input type="checkbox" disabled={isDeployedDemo} checked={form.featured} onChange={(e)=>setForm((f)=>({...f,featured:e.target.checked}))}/>Mark as featured</label><button disabled={isDeployedDemo} className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black disabled:cursor-not-allowed disabled:bg-black/30 disabled:text-white">Create product</button></form><div className="space-y-4">{products.map((product)=><div key={product.id} className="card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between"><div><p className="text-xs uppercase tracking-[0.2em] text-black/50">{product.category}</p><h2 className="text-lg font-medium">{product.name}</h2><p className="text-sm text-black/60">{formatCurrency(product.price)} · Stock {product.inventory}</p></div><button disabled={isDeployedDemo} onClick={()=>remove(product.id)} className="rounded-full border border-black/10 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:bg-black/5 disabled:text-black/40">Delete</button></div>)}</div></div>;
}
