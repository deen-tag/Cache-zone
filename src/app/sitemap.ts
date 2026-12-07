import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES, SITE } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/boutique", "/categories", "/promotions", "/avis", "/a-propos", "/contact", "/faq", "/livraison", "/retours", "/cgv", "/confidentialite", "/suivi"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}` })),
    ...CATEGORIES.map((c) => ({ url: `${SITE.url}${c.path}` })),
    ...PRODUCTS.map((p) => ({ url: `${SITE.url}/produit/${p.slug}` })),
  ];
}
