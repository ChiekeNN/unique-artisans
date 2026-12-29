import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource/atkinson-hyperlegible-next/400.css";
import "@fontsource/atkinson-hyperlegible-next/700.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Unique Artisans — Verified Uniport Artisans",
    template: "%s · Unique Artisans",
  },
  icons: { icon: "/uniport-logo.png", apple: "/uniport-logo.png" },
  description:
    "Find and book vetted University of Port Harcourt staff and student artisans directly via WhatsApp.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#303080",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
