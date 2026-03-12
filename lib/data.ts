import { prisma } from "@/lib/prisma";
import { demoProducts } from "@/lib/demo-data";
import { isVercel } from "@/lib/env";

export const getProducts = () => isVercel ? Promise.resolve([...demoProducts]) : prisma.product.findMany({ orderBy: [{ featured: "desc" }, { createdAt: "desc" }] });
export const getFeaturedProducts = () => isVercel ? Promise.resolve(demoProducts.filter((p) => p.featured).slice(0, 3)) : prisma.product.findMany({ where: { featured: true }, take: 3, orderBy: { createdAt: "desc" } });
export const getProductBySlug = (slug: string) => isVercel ? Promise.resolve(demoProducts.find((p) => p.slug === slug) ?? null) : prisma.product.findUnique({ where: { slug } });
export const getUsers = () => isVercel ? Promise.resolve([]) : prisma.user.findMany({ select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true }, orderBy: [{ role: "desc" }, { createdAt: "desc" }] });
export const parseArray = <T,>(value: string) => {
  try {
    return JSON.parse(value) as T[];
  } catch {
    return [];
  }
};
