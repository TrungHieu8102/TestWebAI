"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  user: { name: string; role: "ADMIN" | "USER" } | null;
};

export function AuthButtons({ user }: Props) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
    router.push("/");
  }

  if (!user) {
    return <div className="flex items-center gap-3"><Link href="/login">Login</Link><Link href="/register" className="rounded-full bg-black px-4 py-2 text-white">Register</Link></div>;
  }

  return <div className="flex items-center gap-3"><span className="hidden text-black/60 md:inline">{user.name}</span>{user.role === "ADMIN" && <Link href="/admin">Admin</Link>}<button onClick={logout}>Logout</button></div>;
}
