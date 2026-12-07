import Link from "next/link";
import { LockKeyhole } from "lucide-react";

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="CacheZone – accueil">
      <span className="grid h-10 w-10 place-items-center rounded-[15px] bg-gradient-to-br from-[#b99aff] via-[#7846d8] to-[#35156f] shadow-[0_10px_28px_-9px_rgba(93,42,196,.95)] ring-1 ring-white/25">
        <LockKeyhole className="h-[19px] w-[19px] text-white" strokeWidth={1.8} aria-hidden />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[22px] font-extrabold tracking-[-.055em] ${light ? "text-white" : "text-ink"}`}>
          Cache<span className="text-violet-light">Zone</span>
        </span>
        <span className={`hidden text-[9px] font-medium tracking-[.035em] sm:block ${light ? "text-neutral-400" : "text-neutral-500"}`}>
          Cachez. Protégez. Emportez.
        </span>
      </span>
    </Link>
  );
}
