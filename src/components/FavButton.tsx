"use client";
import { Heart } from "lucide-react";
import { useFavoritos } from "@/lib/favoritos";

export function FavButton({ refCode, className = "" }: { refCode: string; className?: string }) {
  const { has, toggle } = useFavoritos();
  const on = has(refCode);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(refCode);
      }}
      aria-pressed={on}
      aria-label={on ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      className={`grid h-10 w-10 place-items-center rounded-full bg-white/95 shadow transition hover:scale-110 ${className}`}
    >
      <Heart className={`h-5 w-5 ${on ? "fill-red-500 text-red-500" : "text-ink/70"}`} />
    </button>
  );
}
