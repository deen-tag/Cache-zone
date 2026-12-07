"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertTriangle, Lock, Loader2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { computeTotals } from "@/lib/cart-math";
import { SHIPPING, SITE, type ShippingMethodId } from "@/lib/config";
import { eur } from "@/lib/format";
import { orderService, type OrderAddress } from "@/lib/services";
import { getProduct } from "@/data/products";

type Errors = Partial<Record<keyof OrderAddress | "terms", string>>;

function validate(a: OrderAddress, terms: boolean): Errors {
  const e: Errors = {};
  if (a.fullName.trim().length < 3) e.fullName = "Nom complet requis.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email)) e.email = "Email invalide.";
  if (a.phone && !/^[+\d][\d\s.()-]{7,}$/.test(a.phone)) e.phone = "Numéro invalide.";
  if (a.address.trim().length < 5) e.address = "Adresse requise.";
  if (!/^\d{5}$/.test(a.postalCode)) e.postalCode = "Code postal à 5 chiffres.";
  if (a.city.trim().length < 2) e.city = "Ville requise.";
  if (!terms) e.terms = "Vous devez accepter les conditions générales de vente.";
  return e;
}

export default function Paiement() {
  const { lines, ready, clear, notify, user } = useStore();
  const router = useRouter();
  const [method, setMethod] = useState<ShippingMethodId>("standard");
  const [terms, setTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [apiError, setApiError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [a, setA] = useState<OrderAddress>({ fullName: user?.name ?? "", email: user?.email ?? "", phone: "", address: "", postalCode: "", city: "", country: "France" });

  const t = computeTotals(lines, method);
  const set = (k: keyof OrderAddress) => (e: React.ChangeEvent<HTMLInputElement>) => setA({ ...a, [k]: e.target.value });

  if (!ready) return <div className="container-cz py-16"><div className="h-64 animate-pulse rounded-2xl bg-mist" aria-busy="true" /></div>;
  if (lines.length === 0)
    return <div className="container-cz py-24 text-center"><p className="mb-4 font-semibold">Votre panier est vide.</p><Link href="/boutique" className="btn-primary">Voir la boutique</Link></div>;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(a, terms);
    setErrors(errs);
    setApiError("");
    if (Object.keys(errs).length) { notify("Merci de corriger les champs signalés.", "error"); return; }
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lines, method, address: a }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) { setApiError(data.error ?? "Le paiement n'a pas pu être initialisé. Aucun montant n'a été débité."); return; }
      sessionStorage.setItem("cz_pending", JSON.stringify({ lines, method, address: a, totals: t }));
      window.location.href = data.url; // redirection vers la page de paiement hébergée Stripe
    } catch {
      setApiError("Erreur réseau : aucun paiement n'a été effectué. Réessayez.");
    } finally { setBusy(false); }
  };

  /** DÉMO uniquement : crée une commande locale, SANS paiement. */
  const simulate = () => {
    const errs = validate(a, terms);
    setErrors(errs);
    if (Object.keys(errs).length) return notify("Merci de corriger les champs signalés.", "error");
    const id = orderService.newId();
    orderService.save({ id, createdAt: new Date().toISOString(), lines, totals: t, shippingMethod: method, address: a, status: "demo" });
    clear();
    router.push(`/confirmation?demo=${id}`);
  };

  const field = (k: keyof OrderAddress, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label className="label" htmlFor={k}>{label}</label>
      <input id={k} value={a[k] ?? ""} onChange={set(k)} aria-invalid={!!errors[k]} className="input" {...props} />
      {errors[k] && <p className="field-error" role="alert">{errors[k]}</p>}
    </div>
  );

  return (
    <div className="container-cz py-10">
      <ol className="mb-8 flex items-center justify-center gap-2 text-sm" aria-label="Étapes">
        {["Livraison", "Paiement", "Confirmation"].map((s, i) => (
          <li key={s} className="flex items-center gap-2"><span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold ${i < 2 ? "bg-violet text-white" : "bg-neutral-200 text-neutral-600"}`}>{i + 1}</span><span className="hidden sm:inline">{s}</span>{i < 2 && <span className="h-px w-8 bg-neutral-300" />}</li>
        ))}
      </ol>
      <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="card p-6"><h2 className="mb-4 text-lg font-bold">Informations de livraison</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">{field("fullName", "Nom complet *", { autoComplete: "name" })}</div>
              {field("email", "Email *", { type: "email", autoComplete: "email" })}
              {field("phone", "Téléphone (optionnel)", { type: "tel", autoComplete: "tel" })}
              <div className="sm:col-span-2">{field("address", "Adresse *", { autoComplete: "street-address" })}</div>
              {field("postalCode", "Code postal *", { inputMode: "numeric", maxLength: 5, autoComplete: "postal-code" })}
              {field("city", "Ville *", { autoComplete: "address-level2" })}
            </div>
            <p className="mt-3 text-xs text-neutral-500">Livraison en France uniquement pour le moment.</p>
          </section>

          <section className="card p-6"><h2 className="mb-4 text-lg font-bold">Mode de livraison</h2>
            <div className="space-y-2">
              {Object.values(SHIPPING).filter((s) => s.enabled).map((s) => (
                <label key={s.id} className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 ${method === s.id ? "border-violet bg-violet/5" : "border-neutral-300"}`}>
                  <span className="flex items-center gap-3"><input type="radio" name="ship" className="accent-violet" checked={method === s.id} onChange={() => setMethod(s.id)} />
                    <span><span className="block font-medium">{s.label}</span><span className="text-xs text-neutral-600">{s.delay}</span></span></span>
                  <span className="font-semibold">{eur(s.price)}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-neutral-500">Délais indicatifs, non garantis.</p>
          </section>

          <section className="card p-6"><h2 className="mb-2 text-lg font-bold">Paiement</h2>
            <p className="text-sm text-neutral-700">Paiement par carte sur la page sécurisée du prestataire (Stripe). Aucune donnée bancaire ne transite par ce site.</p>
          </section>
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">Votre commande</h2>
          <ul className="mt-3 space-y-1 text-sm">{lines.map((l) => <li key={l.slug} className="flex justify-between gap-2"><span>{l.qty} × {getProduct(l.slug)?.name}</span><span>{eur(getProduct(l.slug)!.priceTTC! * l.qty)}</span></li>)}</ul>
          <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between"><dt>Sous-total</dt><dd>{eur(t.subtotal)}</dd></div>
            {t.discount > 0 && <div className="flex justify-between text-violet"><dt>Remise</dt><dd>-{eur(t.discount)}</dd></div>}
            <div className="flex justify-between"><dt>Livraison</dt><dd>{t.shipping === 0 ? "Offerte" : eur(t.shipping)}</dd></div>
            <div className="flex justify-between border-t pt-3 text-lg font-bold"><dt>Total TTC</dt><dd>{eur(t.total)}</dd></div>
          </dl>
          <label className="mt-4 flex items-start gap-2 text-xs"><input type="checkbox" className="mt-0.5 accent-violet" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
            <span>J'accepte les <Link href="/cgv" className="underline">conditions générales de vente</Link> et la <Link href="/confidentialite" className="underline">politique de confidentialité</Link>.</span></label>
          {errors.terms && <p className="field-error" role="alert">{errors.terms}</p>}
          {apiError && <p role="alert" className="mt-4 flex gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800"><AlertTriangle className="h-4 w-4 shrink-0" />{apiError}</p>}
          <button disabled={busy} className="btn-primary mt-5 w-full">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} Payer {eur(t.total)}</button>
          {SITE.demoMode && (
            <button type="button" onClick={simulate} className="btn-outline mt-3 w-full">Simuler une commande (DÉMO, sans paiement)</button>
          )}
          <Link href="/panier" className="mt-3 block text-center text-sm text-neutral-600 hover:text-violet">← Retour au panier</Link>
        </aside>
      </form>
    </div>
  );
}
