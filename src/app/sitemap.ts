import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const res = await fetch("https://dummyjson.com/products?limit=0&select=id");
  const data = await res.json();

  const productUrls: MetadataRoute.Sitemap = data.products.map(
    (p: { id: number }) => ({
      url: `${base}/products/${p.id}`,
      lastModified: new Date(),
    })
  );

  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/products`, lastModified: new Date() },
    ...productUrls,
  ];
}