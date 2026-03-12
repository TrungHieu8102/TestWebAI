import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { getProductBySlug, getProducts, parseArray } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const gallery = parseArray<string>(product.gallery);
  const sizes = parseArray<string>(product.sizes);

  return <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"><div className="space-y-4"><div className="card relative h-[520px] overflow-hidden"><Image src={gallery[0] || product.image} alt={product.name} fill className="object-cover"/></div><div className="grid gap-4 sm:grid-cols-2">{gallery.slice(1).map((src)=><div key={src} className="card relative h-64 overflow-hidden"><Image src={src} alt={product.name} fill className="object-cover"/></div>)}</div></div><div className="card space-y-6 p-8"><p className="text-sm uppercase tracking-[0.25em] text-[var(--gold)]">{product.category}</p><div className="space-y-3"><h1 className="text-4xl font-semibold">{product.name}</h1><p className="text-2xl">{formatCurrency(product.price)}</p></div><p className="text-sm leading-7 text-black/60">{product.description}</p><div className="grid gap-3 rounded-[24px] bg-black/5 p-5 text-sm text-black/60 sm:grid-cols-3"><div><span className="block text-xs uppercase tracking-[0.2em] text-[var(--gold)]">Material</span>{product.material}</div><div><span className="block text-xs uppercase tracking-[0.2em] text-[var(--gold)]">Color</span>{product.color}</div><div><span className="block text-xs uppercase tracking-[0.2em] text-[var(--gold)]">Inventory</span>{product.inventory} available</div></div><AddToCart product={{ id: product.id, name: product.name, slug: product.slug, price: product.price, image: product.image, sizes }} /></div></section>;
}
