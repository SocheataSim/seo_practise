import { cache } from "react";

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  images: string[];
};

// cache() makes this run only once per request, even if both
// generateMetadata and the page call it.
export const getProduct = cache(async (id: string): Promise<Product | null> => {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (!res.ok) return null;
  return res.json();
});