import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Browse all products at My Shop";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";


const BANNER_FILE = "og-banner.jpg";
const BANNER_TYPE = "image/jpeg";

const CATEGORIES = ["Beauty", "Fragrances", "Furniture", "Groceries"];

export default async function Image() {
  let bannerSrc: string | null = null;
  try {
    const file = await readFile(join(process.cwd(), "public", BANNER_FILE));
    bannerSrc = `data:${BANNER_TYPE};base64,${file.toString("base64")}`;
  } catch {
    bannerSrc = null;
  }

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
          backgroundImage: "linear-gradient(135deg, #0f172a, #1e3a8a)",
          color: "white",
          padding: 60,
        }}
      >
        {bannerSrc && (
          <img
            src={bannerSrc}
            width={1200}
            height={630}
            style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }}
          />
        )}

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(15, 23, 42, 0.65)",
          }}
        />

        <div style={{ fontSize: 40, color: "#93c5fd" }}>MY SHOP</div>

        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            marginTop: 16,
            textAlign: "center",
          }}
        >
          All Products
        </div>

        <div style={{ fontSize: 36, marginTop: 20, color: "#cbd5e1" }}>
          Discover quality products at great prices
        </div>

        <div style={{ display: "flex", gap: 16, marginTop: 48 }}>
          {CATEGORIES.map((name) => (
            <div
              key={name}
              style={{
                fontSize: 30,
                padding: "10px 28px",
                borderRadius: 999,
                border: "2px solid #60a5fa",
                color: "#e0f2fe",
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}