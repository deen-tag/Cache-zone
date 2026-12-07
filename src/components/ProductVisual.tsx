import {
  Book, Plug, Coffee, Lightbulb, BatteryCharging, Wallet, KeyRound, Brush, PenLine, Battery, Magnet, Lock,
  Cylinder, Clock, ShieldCheck, Package, GlassWater, PlugZap, HardDrive, Box, type LucideIcon,
} from "lucide-react";
import type { Product, IconName } from "@/data/products";

const ICONS: Record<IconName, LucideIcon> = {
  Book, Plug, Coffee, Lightbulb, BatteryCharging, Wallet, KeyRound, Brush, PenLine, Battery, Magnet, Lock,
  Cylinder, Clock, ShieldCheck, Package, GlassWater, PlugZap, HardDrive, Box,
};

/**
 * Affiche la vraie photo si `product.images[0]` existe.
 * Sinon : visuel TEMPORAIRE clairement signalé (aucune fausse photo produit).
 */
export function ProductVisual({ product, index = 0, className = "" }: { product: Product; index?: number; className?: string }) {
  const src = product.images[index];
  if (src) {
    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${product.name} – ${product.imageStatus === "concept" ? "illustration conceptuelle, " : ""}vue ${index + 1}`} loading="lazy" className="h-full w-full object-cover" />
        {product.imageStatus === "concept" && (
          <span className="absolute bottom-2 left-2 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur">
            Visuel conceptuel · à confirmer
          </span>
        )}
      </div>
    );
  }
  const Icon = ICONS[product.icon];
  return (
    <div
      role="img"
      aria-label={`${product.name} – visuel temporaire`}
      className={`relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-neutral-900 via-ink to-violet-dark/60 ${className}`}
    >
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-violet/30 blur-3xl" />
      <Icon className="relative h-1/3 w-1/3 text-violet-light" strokeWidth={1.25} aria-hidden />
      <span className="absolute bottom-2 left-2 rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/70 backdrop-blur">
        Visuel temporaire
      </span>
    </div>
  );
}
