import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-cz grid place-items-center gap-4 py-28 text-center">
      <p className="font-display text-7xl font-extrabold text-violet">404</p>
      <h1 className="text-2xl font-bold">Cette page est bien cachée…</h1>
      <Link href="/boutique" className="btn-primary">Retour à la boutique</Link>
    </div>
  );
}
