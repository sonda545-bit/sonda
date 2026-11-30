import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Shell from "@/components/Shell";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: `${site.artistName} — ${site.role}`, template: `%s — ${site.artistName}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.artistName,
    title: `${site.artistName} — ${site.role}`,
    description: site.description,
    images: [{ url: site.ogImage, width: 2564, height: 1276 }],
  },
  twitter: { card: "summary_large_image", title: site.artistName, description: site.description, images: [site.ogImage] },
};

export const viewport: Viewport = { themeColor: "#0A0A0A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/inter-tight.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="bg-ink font-sans text-paper">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
