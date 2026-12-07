"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FlaskConical } from "lucide-react";
import { useStore } from "@/lib/store";

/**
 * COMPTE DE DÉMONSTRATION : aucun mot de passe n'est envoyé ni stocké.
 * Pour la production : brancher une vraie authentification (Auth.js, Supabase Auth, Clerk…).
 */
export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { login } = useStore();
  const router = useRouter();
  const reg = mode === "register";
  const [v, setV] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState<Record<string, string>>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (reg && v.name.trim().length < 2) x.name = "Nom requis.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) x.email = "Email invalide.";
    if (v.password.length < 8) x.password = "8 caractères minimum.";
    setErr(x);
    if (Object.keys(x).length) return;
    login({ name: v.name.trim() || v.email.split("@")[0], email: v.email });
    router.push("/compte");
  };

  const f = (k: "name" | "email" | "password", label: string, type = "text") => (
    <div>
      <label className="label" htmlFor={k}>{label}</label>
      <input id={k} type={type} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} className="input" aria-invalid={!!err[k]}
        autoComplete={k === "password" ? (reg ? "new-password" : "current-password") : k === "email" ? "email" : "name"} />
      {err[k] && <p className="field-error" role="alert">{err[k]}</p>}
    </div>
  );

  return (
    <div className="container-cz grid place-items-center py-14">
      <form onSubmit={submit} noValidate className="card w-full max-w-md space-y-4 p-8">
        <h1 className="text-2xl font-bold">{reg ? "Créer un compte" : "Connexion"}</h1>
        <p className="flex gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-900"><FlaskConical className="h-4 w-4 shrink-0" />Compte de démonstration : les données restent dans votre navigateur et aucun mot de passe n'est vérifié.</p>
        {reg && f("name", "Nom")}
        {f("email", "Email", "email")}
        {f("password", "Mot de passe", "password")}
        <button className="btn-primary w-full">{reg ? "Créer mon compte" : "Se connecter"}</button>
        <p className="text-center text-sm text-neutral-600">
          {reg ? <>Déjà inscrit ? <Link href="/connexion" className="font-semibold text-violet">Connexion</Link></> : <>Pas de compte ? <Link href="/inscription" className="font-semibold text-violet">Créer un compte</Link></>}
        </p>
      </form>
    </div>
  );
}
