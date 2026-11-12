"use client"

import { use } from "react"
import { ProductCardComponent, ProductResponse } from "./ProductCardComponent";
import Link from "next/link";

export default function ProductCardListComponent({
  products
}: {
  products: Promise<ProductResponse[]>
}) {
  // use hook 
  const productLists = use(products);
  console.log("===> productlists: ", productLists)

  return (
    <section className="container mx-auto grid grid-cols-1 p-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {
        productLists.map((products) => (
          // productcardcomponent 
            <Link key={products.id} href={`/products/${products.id}?category=${products.category}`}>
            <ProductCardComponent 
            PRODUCT_CARD={products}/>
            </Link>
        ))
      }
    </section>
  )
}
