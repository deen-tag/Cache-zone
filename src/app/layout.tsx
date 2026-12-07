import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/Toaster";
import { SITE } from "@/lib/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "CacheZone – Objets avec compartiments cachés", template: "%s | CacheZone" },
  description: "Cachez. Protégez. Emportez. Objets ingénieux avec compartiments cachés : maison, accessoires, coffres et objets du quotidien.",
  openGraph: { siteName: "CacheZone", locale: "fr_FR", type: "website" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#080808", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <a href="#contenu" className="skip-link">Aller au contenu</a>
        <StoreProvider>
          <Header />
          <main id="contenu" className="min-h-[60vh]">{children}</main>
          <Footer />
          <Toaster />
        </StoreProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org", "@type": "Organization",
              name: "CacheZone", url: SITE.url, email: SITE.email,
            }),
          }}
        />
      </body>
    </html>
  );
}
