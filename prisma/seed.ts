import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const products = [
  { name: "Noir Signature Blazer", slug: "noir-signature-blazer", category: "Outerwear", description: "A sculpted single-breasted blazer with satin peak lapels and a clean tailored waist.", price: 890, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80", gallery: JSON.stringify(["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"]), material: "Wool blend", color: "Black", sizes: JSON.stringify(["XS","S","M","L"]), featured: true, inventory: 9 },
  { name: "Ivory Silk Column Dress", slug: "ivory-silk-column-dress", category: "Dresses", description: "Fluid silk dress with minimalist straps and an elegant evening silhouette.", price: 1240, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80", gallery: JSON.stringify(["https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80"]), material: "Silk charmeuse", color: "Ivory", sizes: JSON.stringify(["XS","S","M"]), featured: true, inventory: 5 },
  { name: "Monogram Leather Tote", slug: "monogram-leather-tote", category: "Bags", description: "Structured everyday tote crafted with supple leather and polished metal hardware.", price: 1560, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80", gallery: JSON.stringify(["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"]), material: "Full-grain leather", color: "Cognac", sizes: JSON.stringify(["One Size"]), featured: true, inventory: 7 },
  { name: "Tailored Palazzo Trousers", slug: "tailored-palazzo-trousers", category: "Bottoms", description: "High-rise palazzo trousers with front pleats and a floor-grazing drape.", price: 620, image: "https://images.unsplash.com/photo-1506629905607-45b5f1d35456?auto=format&fit=crop&w=1200&q=80", gallery: JSON.stringify(["https://images.unsplash.com/photo-1506629905607-45b5f1d35456?auto=format&fit=crop&w=1200&q=80"]), material: "Crepe suiting", color: "Camel", sizes: JSON.stringify(["S","M","L"]), featured: false, inventory: 11 },
  { name: "Maison Chain Loafers", slug: "maison-chain-loafers", category: "Shoes", description: "Soft leather loafers finished with a refined chain detail and cushioned sole.", price: 710, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80", gallery: JSON.stringify(["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80"]), material: "Calf leather", color: "Espresso", sizes: JSON.stringify(["36","37","38","39","40"]), featured: false, inventory: 8 },
  { name: "Atelier Cashmere Scarf", slug: "atelier-cashmere-scarf", category: "Accessories", description: "Lightweight cashmere scarf designed for layering with tonal fringe edges.", price: 320, image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1200&q=80", gallery: JSON.stringify(["https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1200&q=80"]), material: "Cashmere", color: "Taupe", sizes: JSON.stringify(["One Size"]), featured: false, inventory: 15 }
];

async function main() {
  console.log("Seeding users...");
  await prisma.user.upsert({
    where: { email: "admin@luxeatelier.demo" },
    update: {},
    create: {
      email: "admin@luxeatelier.demo",
      name: "Store Admin",
      role: "ADMIN",
      isActive: true,
      passwordHash: hashPassword("Admin123!"),
    },
  });

  await prisma.user.upsert({
    where: { email: "customer@luxeatelier.demo" },
    update: {},
    create: {
      email: "customer@luxeatelier.demo",
      name: "Demo Customer",
      role: "USER",
      isActive: true,
      passwordHash: hashPassword("User123!"),
    },
  });

  console.log("Seeding products...");
  // Delete order items and orders that reference products before deleting products
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.product.createMany({ data: products });

  console.log("Seed complete.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
