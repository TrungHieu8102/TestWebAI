import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  size?: string;
};

export async function POST(request: NextRequest) {
  const body = await request.json();

  const firstName = String(body.firstName || "").trim();
  const lastName = String(body.lastName || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const address = String(body.address || "").trim();
  const city = String(body.city || "").trim();
  const state = String(body.state || "").trim();
  const zip = String(body.zip || "").trim();
  const items: CartItem[] = Array.isArray(body.items) ? body.items : [];

  if (!firstName || !email || !address || !city || !state || !zip || items.length === 0) {
    return NextResponse.json({ error: "Missing required fields or empty cart." }, { status: 400 });
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const user = await getCurrentUser();

  try {
    const order = await prisma.order.create({
      data: {
        userId: user?.id ?? null,
        email,
        name: `${firstName} ${lastName}`.trim(),
        address,
        city,
        state,
        zip,
        total,
        status: "pending",
        items: {
          // productId set to null — snapshot only, decoupled from catalog
          // so product deletions or re-seeds never break existing orders
          create: items.map((item) => ({
            productId: null,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            size: item.size ?? null,
          })),
        },
      },
      include: { items: true },
    });
    return NextResponse.json({ ok: true, orderId: order.id, total: order.total }, { status: 201 });
  } catch (err) {
    console.error("Checkout order create failed:", err);
    return NextResponse.json({ error: "Failed to place order. Please try again." }, { status: 500 });
  }
}
