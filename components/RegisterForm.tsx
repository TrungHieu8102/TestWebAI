"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password"),
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Registration failed.");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return <form onSubmit={submit} className="card mx-auto max-w-md space-y-5 p-8"><div><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Create account</p><h1 className="mt-2 text-3xl font-semibold">Register</h1><p className="mt-2 text-sm text-black/60">Create a customer account to save your place before checkout.</p><p className="mt-2 rounded-[18px] bg-amber-50 px-4 py-3 text-sm text-amber-800">On the current Vercel demo, registration is temporarily disabled until the app is moved from SQLite to Postgres.</p></div><input name="name" required placeholder="Full name" className="w-full rounded-full border border-black/10 px-4 py-3"/><input name="email" required type="email" placeholder="Email address" className="w-full rounded-full border border-black/10 px-4 py-3"/><input name="password" required minLength={8} type="password" placeholder="Password (min 8 chars)" className="w-full rounded-full border border-black/10 px-4 py-3"/>{error && <p className="text-sm text-red-600">{error}</p>}<button disabled={loading} className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-[var(--gold)] hover:text-black disabled:opacity-60">{loading ? "Creating account..." : "Create account"}</button><p className="text-sm text-black/60">Already registered? <Link href="/login" className="underline">Login</Link></p></form>;
}
