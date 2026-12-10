import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";

// optimized font
import localFont from 'next/font/local'

import "./globals.css";

import { NavbarComponent } from "@/components/layout/NavbarComponent";
import { FooterComponent } from "@/components/layout/FooterComponent";
import { Analytics } from "@vercel/analytics/next";
import Image from "next/image";

const googleSans = localFont({
  src:'../../public/fonts/GoogleSans-Regular.ttf'
})

// SEO: site-wide default metadata (pages can override these)
export const metadata: Metadata = {
  // Base URL so relative URLs (OG images, canonical) become absolute
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "My Shop | Browse Products",
    template: "%s | My Shop", // "Phone | My Shop"
  },
  description:
    "Browse our online shop for the latest products, with prices and details for every item.",
  openGraph: {
    type: "website",
    siteName: "My Shop",
    title: "My Shop | Browse Products",
    description:
      "Browse our online shop for the latest products, with prices and details for every item.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children,modal }: {
  children: React.ReactNode,
  modal: React.ReactNode
}) {
  return (
    <html
      lang="en" className={googleSans.className}
    >
      <body className="min-h-full flex flex-col">
        {/* render navbar component here */}
        <NavbarComponent/>
        <h1>សួស្តីសិស្សនិស្សិត</h1>

        {children} 
        {modal}  
        <Analytics/>
        <FooterComponent/>
      </body>

    </html>
  );
}