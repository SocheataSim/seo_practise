
// export default async function ProductByIdPage({
//   params,
//   searchParams
// }:{
//   params: Promise<{id: number | string}>,
//   searchParams: Promise<{category:string }>
// }) {
//   const {id} = await params;
//   const {category} = await searchParams;

//   return (
//     <h1>Welcom To Original Dynamic Route Product By ID : {id}
//       Product Category Name = {category}
//     </h1>
//   )
// }

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/data";

type Props = {
  params: Promise<{ id: string }>;
};

// Dynamic SEO: runs per product and builds the <head> tags
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return { title: "Product not found" };
  }

  const description = product.description.slice(0, 160);

  return {
    title: product.title, // becomes "Product Title | My Shop" 
    description,
    alternates: {
      canonical: `/products/${id}`,
    },
    openGraph: {
      title: product.title,
      description,
      type: "website",
    },
  };
}

export default async function ProductByIdPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
    },
  };

  return (
    <article className="container mx-auto p-8">
      <h1 className="text-3xl font-bold">{product.title}</h1>
      <p className="text-muted-foreground">Category: {product.category}</p>

      {product.images[0] && (
        <Image
          src={product.images[0]}
          alt={product.title}
          width={600}
          height={600}
          className="my-4"
        />
      )}

      <p>{product.description}</p>
      <p className="mt-2 text-xl font-semibold">${product.price}</p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </article>
  );
}