import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { allowCatalogWrites } from "@/lib/env";

export async function GET() {
  return NextResponse.json(
    await prisma.product.findMany({ orderBy: [{ featured: "desc" }, { createdAt: "desc" }] }),
  );
}

export async function POST(request: NextRequest) {
  if (!allowCatalogWrites) {
    return NextResponse.json(
      { error: "Catalog writes are disabled on the deployed demo. Use local development for admin CRUD." },
      { status: 403 },
    );
  }

  const body = await request.json();
  const product = await prisma.product.create({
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

  return NextResponse.json(product, { status: 201 });
}
