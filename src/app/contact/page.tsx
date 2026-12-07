"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/config";
import { useStore } from "@/lib/store";

/** DÉMO : le message n'est pas envoyé. À raccorder (Resend, Formspree, API maison…). */
export default function Contact() {
  const { notify } = useStore();
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (v.name.trim().length < 2) x.name = "Nom requis.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) x.email = "Email invalide.";
    if (v.message.trim().length < 10) x.message = "Message trop court (10 caractères minimum).";
    setErr(x);
    if (Object.keys(x).length) return;
    setV({ name: "", email: "", message: "" });
    notify("Message validé (mode démonstration : il n'a pas été envoyé).");
  };
  return (
    <>
      <PageHero title="Contactez-nous" subtitle="Une question, un besoin ? Notre équipe est là pour vous aider." />
      <div className="container-cz grid gap-8 py-10 md:grid-cols-[320px_1fr]">
        <div className="space-y-4 text-sm">
          <p className="flex gap-3"><Mail className="h-5 w-5 text-violet" />{SITE.email}</p>
          {SITE.address ? <p className="flex gap-3"><MapPin className="h-5 w-5 text-violet" />{SITE.address}</p> : <p className="text-neutral-500">Adresse légale : à renseigner dans src/lib/config.ts.</p>}
        </div>
        <form onSubmit={submit} noValidate className="card space-y-4 p-6">
          {(["name", "email"] as const).map((k) => (
            <div key={k}><label className="label" htmlFor={k}>{k === "name" ? "Votre nom" : "Votre email"}</label>
              <input id={k} type={k === "email" ? "email" : "text"} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} className="input" />
              {err[k] && <p className="field-error" role="alert">{err[k]}</p>}</div>
          ))}
          <div><label className="label" htmlFor="message">Votre message</label>
            <textarea id="message" rows={5} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} className="input" />
            {err.message && <p className="field-error" role="alert">{err.message}</p>}</div>
          <button className="btn-primary">Envoyer le message</button>
        </form>
      </div>
    </>
  );
}
