"use client";

import { FormEvent, useMemo, useState } from "react";
import { Product } from "@prisma/client";
import { formatCurrency } from "@/lib/utils";

type AdminUser = {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string | Date;
};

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

export function AdminClient({ initialProducts, initialUsers }: { initialProducts: Product[]; initialUsers: AdminUser[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [users, setUsers] = useState(initialUsers);
  const [form, setForm] = useState(blank);
  const [message, setMessage] = useState("Admin mode enabled.");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [userForm, setUserForm] = useState<{ name: string; email: string; password: string; role: "ADMIN" | "USER" }>({ name: "", email: "", password: "", role: "USER" });

  const editingProduct = useMemo(() => products.find((x) => x.id === editingId) ?? null, [editingId, products]);

  async function refreshProducts() {
    const res = await fetch("/api/products", { cache: "no-store" });
    setProducts(await res.json());
  }

  async function refreshUsers() {
    const res = await fetch("/api/admin/users", { cache: "no-store" });
    setUsers(await res.json());
  }

  function startEdit(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      slug: product.slug,
      category: product.category,
      description: product.description,
      price: product.price,
      image: product.image,
      material: product.material,
      color: product.color,
      sizes: JSON.parse(product.sizes).join(","),
      inventory: product.inventory,
      featured: product.featured,
    });
  }

  function resetProductForm() {
    setEditingId(null);
    setForm(blank);
  }

  async function submitProduct(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = editingId ? `/api/products/${editingId}` : "/api/products";
    const method = editingId ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        gallery: [form.image],
        sizes: form.sizes.split(",").map((x) => x.trim()).filter(Boolean),
      }),
    });

    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? editingId ? "Product updated." : "Product created." : data.error || "Product action failed.");
    if (res.ok) {
      resetProductForm();
      await refreshProducts();
    }
  }

  async function removeProduct(id: number) {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    setMessage(res.ok ? "Product deleted." : "Delete failed.");
    if (res.ok) await refreshProducts();
  }

  async function createUser(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userForm),
    });
    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? "User created." : data.error || "User creation failed.");
    if (res.ok) {
      setUserForm({ name: "", email: "", password: "", role: "USER" });
      await refreshUsers();
    }
  }

  async function toggleUser(user: AdminUser) {
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: user.role, isActive: !user.isActive }),
    });
    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? "User updated." : data.error || "User update failed.");
    if (res.ok) await refreshUsers();
  }

  async function toggleRole(user: AdminUser) {
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: user.role === "ADMIN" ? "USER" : "ADMIN", isActive: user.isActive }),
    });
    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? "Role updated." : data.error || "Role update failed.");
    if (res.ok) await refreshUsers();
  }

  return <div className="space-y-10"><div className="rounded-[24px] bg-black text-white p-5"><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Status</p><p className="mt-2 text-sm text-white/80">{message}</p></div><div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]"><form onSubmit={submitProduct} className="card space-y-4 p-6"><div><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Products</p><h2 className="mt-2 text-3xl font-semibold">{editingProduct ? "Edit product" : "Create product"}</h2></div>{[["name","Name"],["slug","Slug"],["category","Category"],["description","Description"],["image","Image URL"],["material","Material"],["color","Color"],["sizes","Sizes (comma separated)"]].map(([k,label])=><input key={k} required placeholder={label} value={String(form[k as keyof Payload])} onChange={(e)=>setForm((f)=>({...f,[k]:e.target.value}))} className="w-full rounded-full border border-black/10 px-4 py-3" />)}<div className="grid gap-4 md:grid-cols-2"><input required type="number" min={0} step="1" placeholder="Inventory" value={form.inventory} onChange={(e)=>setForm((f)=>({...f,inventory:Number(e.target.value)}))} className="rounded-full border border-black/10 px-4 py-3"/><input required type="number" min={0} step="0.01" placeholder="Price" value={form.price} onChange={(e)=>setForm((f)=>({...f,price:Number(e.target.value)}))} className="rounded-full border border-black/10 px-4 py-3"/></div><label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={form.featured} onChange={(e)=>setForm((f)=>({...f,featured:e.target.checked}))}/>Mark as featured</label><div className="flex gap-3"><button className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black">{editingProduct ? "Update product" : "Create product"}</button>{editingProduct && <button type="button" onClick={resetProductForm} className="rounded-full border border-black/10 px-5 py-3 text-sm">Cancel</button>}</div></form><div className="space-y-4">{products.map((product)=><div key={product.id} className="card flex flex-col gap-4 p-5"><div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"><div><p className="text-xs uppercase tracking-[0.2em] text-black/50">{product.category}</p><h3 className="text-lg font-medium">{product.name}</h3><p className="text-sm text-black/60">{formatCurrency(product.price)} · Stock {product.inventory}</p></div><div className="flex gap-2"><button onClick={()=>startEdit(product)} className="rounded-full border border-black/10 px-4 py-2 text-sm">Edit</button><button onClick={()=>removeProduct(product.id)} className="rounded-full border border-red-200 px-4 py-2 text-sm text-red-600">Delete</button></div></div></div>)}</div></div><div className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]"><form onSubmit={createUser} className="card space-y-4 p-6"><div><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Users</p><h2 className="mt-2 text-3xl font-semibold">Create user</h2></div><input required placeholder="Full name" value={userForm.name} onChange={(e)=>setUserForm((f)=>({...f,name:e.target.value}))} className="w-full rounded-full border border-black/10 px-4 py-3"/><input required type="email" placeholder="Email" value={userForm.email} onChange={(e)=>setUserForm((f)=>({...f,email:e.target.value}))} className="w-full rounded-full border border-black/10 px-4 py-3"/><input required minLength={8} type="password" placeholder="Temporary password" value={userForm.password} onChange={(e)=>setUserForm((f)=>({...f,password:e.target.value}))} className="w-full rounded-full border border-black/10 px-4 py-3"/><select value={userForm.role} onChange={(e)=>setUserForm((f)=>({...f,role:e.target.value as "ADMIN" | "USER"}))} className="w-full rounded-full border border-black/10 px-4 py-3"><option value="USER">User</option><option value="ADMIN">Admin</option></select><button className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black">Create user</button></form><div className="space-y-4">{users.map((user)=><div key={user.id} className="card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between"><div><p className="text-xs uppercase tracking-[0.2em] text-black/50">{user.role} · {user.isActive ? "Active" : "Disabled"}</p><h3 className="text-lg font-medium">{user.name}</h3><p className="text-sm text-black/60">{user.email}</p></div><div className="flex gap-2"><button onClick={()=>toggleRole(user)} className="rounded-full border border-black/10 px-4 py-2 text-sm">Make {user.role === "ADMIN" ? "user" : "admin"}</button><button onClick={()=>toggleUser(user)} className="rounded-full border border-black/10 px-4 py-2 text-sm">{user.isActive ? "Disable" : "Enable"}</button></div></div>)}</div></div></div>;
}
