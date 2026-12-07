"use client";

import { CheckCircle2, AlertCircle } from "lucide-react";
import { useStore } from "@/lib/store";

export function Toaster() {
  const { toasts } = useStore();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex flex-col items-center gap-2 px-4 md:bottom-6 md:items-end md:pr-6">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto flex max-w-sm animate-fade-up items-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm text-white shadow-glow">
          {t.tone === "ok" ? <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-light" /> : <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />}
          {t.message}
        </div>
      ))}
    </div>
  );
}
