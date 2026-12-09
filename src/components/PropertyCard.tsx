import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, Car, Maximize } from "lucide-react";
import type { Imovel } from "@/lib/data";
import { brl } from "@/lib/format";
import { FavButton } from "./FavButton";

export function Specs({ i, className = "" }: { i: Imovel; className?: string }) {
  const items = [
    { icon: Maximize, v: `${i.area} m²`, show: true },
    { icon: BedDouble, v: `${i.quartos} quarto${i.quartos > 1 ? "s" : ""}`, show: i.quartos > 0 },
    { icon: Bath, v: `${i.banheiros} banh.`, show: i.banheiros > 0 },
    { icon: Car, v: `${i.vagas} vaga${i.vagas > 1 ? "s" : ""}`, show: i.vagas > 0 },
  ];
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/70 ${className}`}>
      {items
        .filter((x) => x.show)
        .map((x) => (
          <li key={x.v} className="flex items-center gap-1.5">
            <x.icon className="h-4 w-4 text-brand-600" /> {x.v}
          </li>
        ))}
    </ul>
  );
}

export function Preco({ i, big = false }: { i: Imovel; big?: boolean }) {
  return (
    <div>
      {i.precoAnterior && <span className="mr-2 text-sm text-ink/40 line-through">{brl(i.precoAnterior)}</span>}
      <span className={`font-bold text-brand-700 ${big ? "text-3xl" : "text-xl"}`}>{brl(i.preco)}</span>
      {i.finalidade === "locacao" && <span className="text-sm text-ink/60">/mês</span>}
    </div>
  );
}

export function PropertyCard({ i, onHover }: { i: Imovel; onHover?: (ref: string | null) => void }) {
  return (
    <Link
      href={`/imovel/${i.ref}`}
      onMouseEnter={onHover ? () => onHover(i.ref) : undefined}
      onMouseLeave={onHover ? () => onHover(null) : undefined}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
        <Image
          src={i.fotos[0]}
          alt={i.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-700">
            {i.finalidade === "venda" ? "Venda" : "Aluguel"}
          </span>
          {i.selo && <span className="rounded-full bg-accent-500 px-3 py-1 text-xs font-semibold text-white">{i.selo}</span>}
        </div>
        <FavButton refCode={i.ref} className="absolute top-3 right-3" />
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs font-medium tracking-wide text-ink/50 uppercase">
          {i.tipo} · {i.bairro}, {i.cidade}
        </p>
        <h3 className="line-clamp-2 min-h-[3rem] font-semibold">{i.titulo}</h3>
        <Specs i={i} />
        <div className="flex items-end justify-between pt-1">
          <Preco i={i} />
          <span className="text-xs text-ink/40">REF {i.ref}</span>
        </div>
      </div>
    </Link>
  );
}
