"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, MessageCircle, Trash2 } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { imoveis, type Imovel } from "@/lib/data";
import { useFavoritos } from "@/lib/favoritos";
import { site, whatsappLink } from "@/lib/config";
import { brl } from "@/lib/format";

const linhas: [string, (i: Imovel) => React.ReactNode][] = [
  ["Preço", (i) => <strong className="text-brand-700">{brl(i.preco)}{i.finalidade === "locacao" && "/mês"}</strong>],
  ["Tipo", (i) => i.tipo],
  ["Bairro", (i) => i.bairro],
  ["Área", (i) => `${i.area} m²`],
  ["Quartos", (i) => i.quartos || "-"],
  ["Suítes", (i) => i.suites || "-"],
  ["Vagas", (i) => i.vagas || "-"],
  ["Condomínio", (i) => (i.condominio ? brl(i.condominio) : "-")],
  ["R$/m²", (i) => brl(i.preco / i.area)],
  ["Financiamento", (i) => (i.financiavel ? "Aceita" : "-")],
];

export default function FavoritosPage() {
  const { refs, toggle, clear } = useFavoritos();
  const [comparar, setComparar] = useState(false);
  const lista = imoveis.filter((i) => refs.includes(i.ref));

  if (lista.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <Heart className="mx-auto h-12 w-12 text-brand-100" />
        <h1 className="mt-4 font-display text-3xl font-semibold text-brand-900">Sua lista está vazia</h1>
        <p className="mt-2 text-ink/60">
          Toque no coração dos imóveis que você gostar. Depois dá pra comparar lado a lado e mandar tudo pra gente de uma vez.
        </p>
        <Link href="/imoveis" className="mt-6 inline-block rounded-full bg-brand-700 px-6 py-3 font-semibold text-white">
          Ver imóveis
        </Link>
      </div>
    );
  }

  const msg = `Olá! Separei estes imóveis no site da Nova Casa e gostaria de saber mais:\n${lista
    .map((i) => `• REF ${i.ref} - ${i.titulo} (${brl(i.preco)})`)
    .join("\n")}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-brand-900">Meus favoritos</h1>
          <p className="text-ink/60">
            {lista.length} imóve{lista.length === 1 ? "l" : "is"} salvo{lista.length === 1 ? "" : "s"} neste navegador
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {lista.length > 1 && (
            <button onClick={() => setComparar(!comparar)} className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-semibold hover:bg-brand-50">
              {comparar ? "Ver em cards" : "Comparar lado a lado"}
            </button>
          )}
          <a
            href={whatsappLink(site.whatsapp.venda, msg)}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" /> Enviar lista no WhatsApp
          </a>
          <button onClick={clear} className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-ink/60 hover:text-red-600">
            <Trash2 className="h-4 w-4" /> Limpar
          </button>
        </div>
      </div>

      {comparar ? (
        <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-black/5">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr>
                <th className="w-32" />
                {lista.map((i) => (
                  <th key={i.ref} className="p-3 text-left align-top font-normal">
                    <Link href={`/imovel/${i.ref}`} className="block">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                        <Image src={i.fotos[0]} alt="" fill sizes="240px" className="object-cover" />
                      </div>
                      <p className="mt-2 line-clamp-2 font-semibold">{i.titulo}</p>
                    </Link>
                    <button onClick={() => toggle(i.ref)} className="mt-1 text-xs text-ink/50 hover:text-red-600">
                      Remover
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {linhas.map(([nome, fn]) => (
                <tr key={nome} className="border-t border-black/5">
                  <td className="p-3 font-medium text-ink/60">{nome}</td>
                  {lista.map((i) => (
                    <td key={i.ref} className="p-3">
                      {fn(i)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((i) => (
            <PropertyCard key={i.ref} i={i} />
          ))}
        </div>
      )}
    </div>
  );
}
