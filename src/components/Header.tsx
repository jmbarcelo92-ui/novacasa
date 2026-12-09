"use client";
import Link from "next/link";
import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { useFavoritos } from "@/lib/favoritos";

const links = [
  { href: "/imoveis?finalidade=venda", label: "Comprar" },
  { href: "/imoveis?finalidade=locacao", label: "Alugar" },
  { href: "/anuncie", label: "Anuncie seu imóvel" },
  { href: "/proposta", label: "Proposta" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { refs } = useFavoritos();

  return (
    <header className="sticky top-0 z-[1000] border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm font-medium text-ink/80 hover:bg-brand-50">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/favoritos"
            className="relative flex items-center gap-2 rounded-full border border-black/10 px-3 py-2 text-sm font-medium hover:bg-brand-50"
          >
            <Heart className="h-4 w-4 text-brand-700" />
            <span className="hidden sm:inline">Favoritos</span>
            {refs.length > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent-500 px-1 text-xs font-bold text-white">
                {refs.length}
              </span>
            )}
          </Link>
          <button className="rounded-full p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-black/5 bg-white px-4 py-2 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 font-medium">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
