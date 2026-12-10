import { ImageResponse } from "next/og";
import { getProduct } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "white",
          color: "black",
          padding: 60,
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, textAlign: "center" }}>
          {product?.title ?? "Product"}
        </div>
        {product && (
          <div style={{ fontSize: 48, marginTop: 24 }}>
            {`$${product.price}`}
            </div>
        )}
        <div style={{ fontSize: 32, marginTop: 40, color: "#666" }}>My Shop</div>
      </div>
    ),
    size
  );
}