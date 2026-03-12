"use client";
import { useCartStore } from "@/lib/store";
export function CartBadge(){ const items = useCartStore((s)=>s.items); const count = items.reduce((n,x)=>n+x.quantity,0); return <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[var(--gold)] px-1.5 py-0.5 text-[10px] font-bold text-black">{count}</span>; }
