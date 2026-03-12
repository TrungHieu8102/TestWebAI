import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { allowCatalogWrites } from "@/lib/env";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id: Number(id) } });
  return product ? NextResponse.json(product) : NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!allowCatalogWrites) {
    return NextResponse.json(
      { error: "Catalog writes are disabled on the deployed demo. Use local development for admin CRUD." },
      { status: 403 },
    );
  }

  const { id } = await params;
  const body = await request.json();
  const product = await prisma.product.update({
    where: { id: Number(id) },
    data: {
      name: body.name,
      slug: body.slug,
      category: body.category,
      description: body.description,
      price: Number(body.price),
      image: body.image,
      gallery: JSON.stringify(body.gallery || [body.image]),
      material: body.material,
      color: body.color,
      sizes: JSON.stringify(body.sizes || []),
      inventory: Number(body.inventory ?? 0),
      featured: Boolean(body.featured),
    },
  });
  return NextResponse.json(product);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!allowCatalogWrites) {
    return NextResponse.json(
      { error: "Catalog writes are disabled on the deployed demo. Use local development for admin CRUD." },
      { status: 403 },
    );
  }

  const { id } = await params;
  await prisma.product.delete({ where: { id: Number(id) } });
  return NextResponse.json({ ok: true });
}
