import Link from "next/link";
import { Logo } from "./Logo";
import { CATEGORIES, SITE } from "@/lib/config";

const col = "space-y-2 text-sm text-neutral-400";
const h = "mb-3 text-sm font-semibold text-white";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5 bg-[radial-gradient(ellipse_at_80%_0%,rgba(124,58,237,.18),transparent_35%),#09080d] pb-24 pt-16 text-white md:pb-10">
      <div className="container-cz grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-neutral-400">Objets ingénieux avec compartiments cachés, pour ranger vos essentiels en toute discrétion.</p>
        </div>
        <div>
          <h3 className={h}>Boutique</h3>
          <ul className={col}>
            <li><Link href="/boutique" className="hover:text-white">Toute la boutique</Link></li>
            {CATEGORIES.map((c) => <li key={c.slug}><Link href={c.path} className="hover:text-white">{c.name}</Link></li>)}
            <li><Link href="/promotions" className="hover:text-white">Promotions</Link></li>
          </ul>
        </div>
        <div>
          <h3 className={h}>Aide</h3>
          <ul className={col}>
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/suivi" className="hover:text-white">Suivi de livraison</Link></li>
            <li><Link href="/livraison" className="hover:text-white">Politique de livraison</Link></li>
            <li><Link href="/retours" className="hover:text-white">Retours et remboursement</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/avis" className="hover:text-white">Avis clients</Link></li>
          </ul>
        </div>
        <div>
          <h3 className={h}>Informations</h3>
          <ul className={col}>
            <li><Link href="/a-propos" className="hover:text-white">À propos</Link></li>
            <li><Link href="/cgv" className="hover:text-white">Conditions générales de vente</Link></li>
            <li><Link href="/confidentialite" className="hover:text-white">Politique de confidentialité</Link></li>
            <li><Link href="/compte" className="hover:text-white">Mon compte</Link></li>
            <li>{SITE.email}</li>
          </ul>
        </div>
      </div>
      <div className="container-cz mt-12 border-t border-white/10 pt-7 text-xs leading-6 text-neutral-500">
        © {new Date().getFullYear()} CacheZone. Paiement par carte via un prestataire sécurisé. Les compartiments servent à ranger de petits objets : aucune inviolabilité n'est garantie.
      </div>
    </footer>
  );
}
