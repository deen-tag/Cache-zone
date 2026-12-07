import type { ReactNode } from "react";

export function PageHero({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="hero-bg relative overflow-hidden text-white">
      <div className="container-cz relative py-14 sm:py-20">
        <h1 className="animate-fade-up max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl animate-fade-up text-base leading-7 text-white/65 sm:text-lg">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="container-cz pt-5 text-xs text-neutral-500">
      {items.map((it, i) => (
        <span key={it.label}>
          {it.href ? <a href={it.href} className="hover:text-violet">{it.label}</a> : <span className="text-ink">{it.label}</span>}
          {i < items.length - 1 && " › "}
        </span>
      ))}
    </nav>
  );
}
