import Image from "next/image";
import Link from "next/link";
import { Product } from "@prisma/client";
import { formatCurrency } from "@/lib/utils";
export function ProductCard({product}:{product:Product}){return <Link href={`/products/${product.slug}`} className="card overflow-hidden"><div className="relative h-80"><Image src={product.image} alt={product.name} fill className="object-cover" /></div><div className="p-5"><div className="mb-2 flex items-start justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.25em] text-black/50">{product.category}</p><h3 className="text-xl font-medium">{product.name}</h3></div><span className="text-sm font-medium">{formatCurrency(product.price)}</span></div><p className="text-sm text-black/60">{product.description}</p></div></Link>}
export function ProductGrid({products}:{products:Product[]}){return <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{products.map((product)=><ProductCard key={product.id} product={product} />)}</div>}
