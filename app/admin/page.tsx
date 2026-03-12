import { AdminClient } from "@/components/AdminClient";
import { getProducts, getUsers } from "@/lib/data";
import { requireAdmin } from "@/lib/auth";

export default async function AdminPage() {
  await requireAdmin();
  const [products, users] = await Promise.all([getProducts(), getUsers()]);

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Admin</p>
        <h1 className="mt-2 text-4xl font-semibold">Store control center</h1>
        <p className="mt-2 max-w-2xl text-sm text-black/60">
          Manage products, user access, and basic store operations from one place.
        </p>
      </div>
      <AdminClient initialProducts={products} initialUsers={users} />
    </section>
  );
}
