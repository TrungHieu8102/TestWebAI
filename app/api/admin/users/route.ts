import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, requireAdmin } from "@/lib/auth";

export async function GET() {
  await requireAdmin();
  const users = await prisma.user.findMany({
    orderBy: [{ role: "desc" }, { createdAt: "desc" }],
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
  });
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  await requireAdmin();
  const body = await request.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const role = body.role === "ADMIN" ? "ADMIN" : "USER";

  if (!name || !email || password.length < 8) {
    return NextResponse.json({ error: "Please provide name, email, and a password with at least 8 characters." }, { status: 400 });
  }

  const user = await prisma.user.create({
    data: { name, email, passwordHash: hashPassword(password), role, isActive: true },
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
  });

  return NextResponse.json(user, { status: 201 });
}
