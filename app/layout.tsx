import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CartBadge } from "@/components/CartBadge";
import { AuthButtons } from "@/components/AuthButtons";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "LUXE ATELIER", description: "Luxury-inspired fashion ecommerce demo" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();

  return <html lang="en"><body><header className="sticky top-0 z-20 border-b border-black/5 bg-[#f6f1e8]/95 backdrop-blur"><div className="container flex flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between"><Link href="/" className="text-lg font-semibold tracking-[0.3em]">LUXE ATELIER</Link><nav className="flex flex-wrap items-center gap-5 text-sm text-black/70"><Link href="/products">Shop</Link><Link href="/checkout">Checkout</Link><Link href="/cart" className="flex items-center gap-2">Cart <CartBadge /></Link><AuthButtons user={user ? { name: user.name, role: user.role } : null} /></nav></div></header><main className="container min-h-screen px-6 py-10">{children}</main><footer className="border-t border-black/5 bg-white"><div className="container px-6 py-8 text-sm text-black/60">Luxury-inspired ecommerce demo built with Next.js, Prisma, authentication, and admin management.</div></footer></body></html>;
}
