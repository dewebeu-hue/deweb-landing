import type { Metadata } from "next";
import { deploymentRobots, SITE_ORIGIN } from "../lib/seo-policy";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import "./surfaces.css";
import "./studio.css";
import "./detail.css";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

// Every HTML document must be rendered with the nonce for its own response.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "deweb — Kreativno-tehnološki studio",
  description:
    "Web stranice, poslovne aplikacije, reklamni video i AI automatizacija za poduzeća.",
  robots: deploymentRobots(process.env.VERCEL_ENV),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hr">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
