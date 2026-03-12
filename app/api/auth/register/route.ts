import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, hashPassword } from "@/lib/auth";
import { isVercel } from "@/lib/env";

export async function POST(request: NextRequest) {
  if (isVercel) {
    return NextResponse.json({ error: "Registration is temporarily disabled on the Vercel demo until Postgres is connected." }, { status: 503 });
  }

  const body = await request.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!name || !email || password.length < 8) {
    return NextResponse.json({ error: "Please provide name, email, and a password with at least 8 characters." }, { status: 400 });
  }

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    return NextResponse.json({ error: "Email is already registered." }, { status: 409 });
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashPassword(password),
      role: "USER",
      isActive: true,
    },
  });

  await createSession(user.id);
  return NextResponse.json({ ok: true });
}
