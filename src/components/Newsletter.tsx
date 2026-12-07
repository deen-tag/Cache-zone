"use client";

import { useState, type FormEvent } from "react";
import { useStore } from "@/lib/store";

/** DÉMO : aucun envoi réel. À raccorder à votre outil d'emailing (avec consentement RGPD). */
export function Newsletter() {
  const { notify } = useStore();
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [consent, setConsent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr("Adresse email invalide.");
    if (!consent) return setErr("Merci d'accepter de recevoir nos emails.");
    setErr("");
    setEmail("");
    setConsent(false);
    notify("Inscription enregistrée (mode démonstration : aucun email n'est envoyé).");
  };

  return (
    <section className="container-cz mt-16" aria-labelledby="nl-title">
      <div className="hero-bg overflow-hidden rounded-3xl p-8 text-white sm:p-12">
        <h2 id="nl-title" className="text-2xl font-bold sm:text-3xl">Restez dans la zone</h2>
        <p className="mt-2 max-w-xl text-neutral-300">Nouveautés et offres réelles de la boutique, sans spam. Désinscription possible à tout moment.</p>
        <form onSubmit={submit} noValidate className="mt-6 max-w-xl">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="votre@email.fr" aria-label="Votre email" className="input !border-white/20 !bg-white/10 !text-white placeholder:text-neutral-400" />
            <button className="btn-primary shrink-0">S'inscrire</button>
          </div>
          <label className="mt-3 flex items-start gap-2 text-xs text-neutral-300">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-violet" />
            J'accepte de recevoir les emails de CacheZone.
          </label>
          {err && <p role="alert" className="mt-2 text-xs text-red-300">{err}</p>}
        </form>
      </div>
    </section>
  );
}
