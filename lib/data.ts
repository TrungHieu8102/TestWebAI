import { prisma } from "@/lib/prisma";

export const getProducts = () =>
  prisma.product.findMany({ orderBy: [{ featured: "desc" }, { createdAt: "desc" }] });

export const getFeaturedProducts = () =>
  prisma.product.findMany({ where: { featured: true }, take: 3, orderBy: { createdAt: "desc" } });

export const getProductBySlug = (slug: string) =>
  prisma.product.findUnique({ where: { slug } });

export const getUsers = () =>
  prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
    orderBy: [{ role: "desc" }, { createdAt: "desc" }],
  });

export const parseArray = <T,>(value: string) => {
  try {
    return JSON.parse(value) as T[];
  } catch {
    return [];
  }
};
