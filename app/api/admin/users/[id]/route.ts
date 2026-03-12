import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const userId = Number(id);
  const body = await request.json();

  const existing = await prisma.user.findUnique({ where: { id: userId } });
  if (!existing) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  const nextRole = body.role === "ADMIN" ? "ADMIN" : "USER";
  const nextActive = typeof body.isActive === "boolean" ? body.isActive : existing.isActive;

  if (existing.id === admin.id && (!nextActive || nextRole !== "ADMIN")) {
    return NextResponse.json({ error: "You cannot remove your own admin access or deactivate yourself." }, { status: 400 });
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { role: nextRole, isActive: nextActive },
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
  });

  return NextResponse.json(user);
}
