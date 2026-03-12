"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store";

export function CheckoutClient({ user }: { user: { name: string; email: string } | null }) {
  const router = useRouter();
  const clearCart = useCartStore((s) => s.clearCart);
  const [done, setDone] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    clearCart();
    setDone(true);
  }

  if (!user) {
    return <div className="card space-y-4 p-8"><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Checkout</p><h1 className="text-3xl font-semibold">Login required</h1><p className="text-sm text-black/60">Please log in or create an account before checking out.</p><button onClick={() => router.push("/login")} className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black">Go to login</button></div>;
  }

  const names = user.name.split(" ");
  const firstName = names[0] || "";
  const lastName = names.slice(1).join(" ");

  return <form onSubmit={submit} className="card space-y-5 p-8"><div><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Checkout</p><h1 className="mt-2 text-3xl font-semibold">Delivery & payment details</h1><p className="mt-2 text-sm text-black/60">Demo-only form. No real payment processing is connected.</p></div><div className="grid gap-4 md:grid-cols-2"><input required placeholder="First name" defaultValue={firstName} className="rounded-full border border-black/10 px-4 py-3"/><input required placeholder="Last name" defaultValue={lastName} className="rounded-full border border-black/10 px-4 py-3"/></div><input required type="email" placeholder="Email address" defaultValue={user.email} className="w-full rounded-full border border-black/10 px-4 py-3"/><input required placeholder="Street address" className="w-full rounded-full border border-black/10 px-4 py-3"/><div className="grid gap-4 md:grid-cols-3"><input required placeholder="City" className="rounded-full border border-black/10 px-4 py-3"/><input required placeholder="State" className="rounded-full border border-black/10 px-4 py-3"/><input required placeholder="ZIP code" className="rounded-full border border-black/10 px-4 py-3"/></div><input required placeholder="Card number (demo)" className="w-full rounded-full border border-black/10 px-4 py-3"/><button className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black">Place demo order</button>{done && <p className="text-sm text-green-700">Order placed. This demo clears the cart and shows confirmation.</p>}</form>;
}
