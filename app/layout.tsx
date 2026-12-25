import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Providers from "@/components/layout/Providers";
import { site } from "@/lib/site";

const mona = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Soffit | Homes worth seeing at dusk", template: "%s | Soffit" },
  description: "Soffit sells, lets and manages homes in Dubai, Lisbon, Marbella, Athens and Uluwatu. Every listing tells you how much evening light it gets.",
  openGraph: { siteName: "Soffit", type: "website", images: ["/renders/villa-dusk.jpg"] },
};
export const viewport: Viewport = { themeColor: "#0d1623", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable}>
      <body>
        <a href="#main" className="slab slab-light fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
