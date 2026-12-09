"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

export function Galeria({ fotos, titulo }: { fotos: string[]; titulo: string }) {
  const [aberta, setAberta] = useState<number | null>(null);
  const prox = useCallback((d: number) => setAberta((a) => (a === null ? a : (a + d + fotos.length) % fotos.length)), [fotos.length]);

  useEffect(() => {
    if (aberta === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberta(null);
      if (e.key === "ArrowRight") prox(1);
      if (e.key === "ArrowLeft") prox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberta, prox]);

  const grade = fotos.slice(0, 5);
  return (
    <>
      <div className="relative grid h-[260px] gap-2 overflow-hidden rounded-3xl sm:h-[440px] sm:grid-cols-4 sm:grid-rows-2">
        {grade.map((f, n) => (
          <button
            key={f + n}
            onClick={() => setAberta(n)}
            className={`relative overflow-hidden bg-brand-50 ${n === 0 ? "sm:col-span-2 sm:row-span-2" : "hidden sm:block"} ${grade.length === 1 ? "sm:col-span-4" : ""}`}
          >
            <Image src={f} alt={`${titulo}, foto ${n + 1}`} fill priority={n === 0} sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition hover:scale-105" />
          </button>
        ))}
        <button
          onClick={() => setAberta(0)}
          className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow"
        >
          <Images className="h-4 w-4" /> {fotos.length} fotos
        </button>
      </div>

      {aberta !== null && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/95" role="dialog" aria-label="Galeria de fotos">
          <button onClick={() => setAberta(null)} className="absolute top-4 right-4 p-2 text-white" aria-label="Fechar">
            <X className="h-8 w-8" />
          </button>
          <button onClick={() => prox(-1)} className="absolute left-2 p-3 text-white sm:left-6" aria-label="Foto anterior">
            <ChevronLeft className="h-10 w-10" />
          </button>
          <div className="relative h-[80vh] w-[90vw]">
            <Image src={fotos[aberta]} alt={`${titulo}, foto ${aberta + 1}`} fill sizes="90vw" className="object-contain" />
          </div>
          <button onClick={() => prox(1)} className="absolute right-2 p-3 text-white sm:right-6" aria-label="Próxima foto">
            <ChevronRight className="h-10 w-10" />
          </button>
          <p className="absolute bottom-4 text-sm text-white/70">
            {aberta + 1} / {fotos.length}
          </p>
        </div>
      )}
    </>
  );
}
