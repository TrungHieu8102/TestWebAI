"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store";

export function CheckoutClient({ user }: { user: { name: string; email: string } | null }) {
  const router = useRouter();
  const { items, clearCart } = useCartStore((s) => ({ items: s.items, clearCart: s.clearCart }));
  const [orderId, setOrderId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <div className="card space-y-4 p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Checkout</p>
        <h1 className="text-3xl font-semibold">Login required</h1>
        <p className="text-sm text-black/60">Please log in or create an account before checking out.</p>
        <button
          onClick={() => router.push("/login?redirect=/checkout")}
          className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black"
        >
          Go to login
        </button>
      </div>
    );
  }

  const names = user.name.split(" ");
  const firstName = names[0] || "";
  const lastName = names.slice(1).join(" ");

  async function submit(e: { preventDefault(): void; currentTarget: HTMLFormElement }) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const fd = new FormData(e.currentTarget);

    const payload = {
      firstName: fd.get("firstName"),
      lastName: fd.get("lastName"),
      email: fd.get("email"),
      address: fd.get("address"),
      city: fd.get("city"),
      state: fd.get("state"),
      zip: fd.get("zip"),
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        size: item.size,
      })),
    };

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Order failed. Please try again.");
      } else {
        clearCart();
        setOrderId(data.orderId);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (orderId) {
    return (
      <div className="card space-y-4 p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Order confirmed</p>
        <h1 className="text-3xl font-semibold">Thank you for your order!</h1>
        <p className="text-sm text-black/60">
          Your order <span className="font-medium text-black">#{orderId}</span> has been received and is being processed.
        </p>
        <button
          onClick={() => router.push("/products")}
          className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black"
        >
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card space-y-5 p-8">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Checkout</p>
        <h1 className="mt-2 text-3xl font-semibold">Delivery details</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <input name="firstName" required placeholder="First name" defaultValue={firstName} className="rounded-full border border-black/10 px-4 py-3" />
        <input name="lastName" placeholder="Last name" defaultValue={lastName} className="rounded-full border border-black/10 px-4 py-3" />
      </div>
      <input name="email" required type="email" placeholder="Email address" defaultValue={user.email} className="w-full rounded-full border border-black/10 px-4 py-3" />
      <input name="address" required placeholder="Street address" className="w-full rounded-full border border-black/10 px-4 py-3" />
      <div className="grid gap-4 md:grid-cols-3">
        <input name="city" required placeholder="City" className="rounded-full border border-black/10 px-4 py-3" />
        <input name="state" required placeholder="State" className="rounded-full border border-black/10 px-4 py-3" />
        <input name="zip" required placeholder="ZIP code" className="rounded-full border border-black/10 px-4 py-3" />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        disabled={loading || items.length === 0}
        className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black disabled:opacity-50"
      >
        {loading ? "Placing order..." : "Place order"}
      </button>
      {items.length === 0 && <p className="text-sm text-black/50">Your cart is empty.</p>}
    </form>
  );
}
