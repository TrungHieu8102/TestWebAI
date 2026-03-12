import { AdminClient } from "@/components/AdminClient";
import { getProducts, getUsers } from "@/lib/data";
import { requireAdmin } from "@/lib/auth";
import { isVercel } from "@/lib/env";

export default async function AdminPage() {
  if (isVercel) {
    return <section className="card space-y-4 p-8"><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Admin</p><h1 className="text-3xl font-semibold">Admin is temporarily offline on the Vercel demo</h1><p className="text-sm text-black/60">This deployed version is running in read-only demo mode because SQLite is not suitable for production runtime on Vercel. Next step is moving to Postgres, then admin/user management will work properly online.</p></section>;
  }

  await requireAdmin();
  const [products, users] = await Promise.all([getProducts(), getUsers()]);

  return <section className="space-y-6"><div><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Admin</p><h1 className="mt-2 text-4xl font-semibold">Store control center</h1><p className="mt-2 max-w-2xl text-sm text-black/60">Manage products, user access, and basic store operations from one place.</p></div><AdminClient initialProducts={products} initialUsers={users} /></section>;
}
