import { Rozha_One, Hind } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/Chrome";
import { site } from "@/lib/site";
const head = Rozha_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--f-head", display: "swap" });
const body = Hind({ weight: ["400", "600", "700"], subsets: ["latin", "devanagari"], variable: "--f-body", display: "swap" });
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName} | Kulhad Chai, Bun Maska & Snacks`, template: `%s | ${site.fullName}` },
  description: site.description, keywords: site.keywords, alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: site.fullName, title: site.fullName, description: site.description, url: site.url },
  twitter: { card: "summary", title: site.fullName, description: site.description },
};
export const viewport = { themeColor: "#16337A" };
const jsonLd = { "@context": "https://schema.org", "@type": "CafeOrCoffeeShop", name: site.fullName, url: site.url, description: site.description,
  servesCuisine: ["Tea", "Indian snacks"], ...(site.phoneRaw && { telephone: site.phoneRaw }),
  address: { "@type": "PostalAddress", addressLocality: "Bhadohi", addressRegion: "Uttar Pradesh", addressCountry: "IN" } };
export default function RootLayout({ children }) {
  return (
    <html lang="hi-IN" className={`${head.variable} ${body.variable}`}><body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header /><main>{children}</main><Footer />
    </body></html>
  );
}
