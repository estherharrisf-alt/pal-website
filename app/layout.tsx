import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site/general";
import "./globals.css";

const albert = localFont({
  src: "./fonts/albert-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-albert",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.tagline}` }],
  },
  twitter: { card: "summary_large_image", images: ["/share.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={albert.variable}>
      <body>
        <a
          href="#main"
          className="absolute left-4 top-3 z-50 -translate-y-24 rounded-lg bg-navy px-5 py-3 font-bold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
