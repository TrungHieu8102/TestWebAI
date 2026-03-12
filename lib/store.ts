"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartItem = { id: number; name: string; slug: string; price: number; image: string; quantity: number; size?: string };
type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: number, size?: string) => void;
  updateQuantity: (id: number, quantity: number, size?: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((x) => x.id === item.id && x.size === item.size);
          return existing
            ? { items: state.items.map((x) => x.id === item.id && x.size === item.size ? { ...x, quantity: x.quantity + 1 } : x) }
            : { items: [...state.items, { ...item, quantity: 1 }] };
        }),
      removeItem: (id, size) =>
        set((state) => ({ items: state.items.filter((x) => !(x.id === id && x.size === size)) })),
      updateQuantity: (id, quantity, size) =>
        set((state) => ({
          items: state.items.map((x) => x.id === id && x.size === size ? { ...x, quantity } : x).filter((x) => x.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: "luxe-cart" }
  )
);
