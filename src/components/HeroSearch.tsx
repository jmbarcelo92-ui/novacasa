"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { bairros, tipos } from "@/lib/data";

const faixas = {
  venda: [
    { label: "Qualquer valor", v: "" },
    { label: "Até R$ 300 mil", v: "300000" },
    { label: "Até R$ 500 mil", v: "500000" },
    { label: "Até R$ 800 mil", v: "800000" },
    { label: "Até R$ 1,5 milhão", v: "1500000" },
  ],
  locacao: [
    { label: "Qualquer valor", v: "" },
    { label: "Até R$ 1.500", v: "1500" },
    { label: "Até R$ 2.500", v: "2500" },
    { label: "Até R$ 4.000", v: "4000" },
  ],
};

export function HeroSearch() {
  const router = useRouter();
  const [finalidade, setFinalidade] = useState<"venda" | "locacao">("venda");
  const [tipo, setTipo] = useState("");
  const [bairro, setBairro] = useState("");
  const [precoMax, setPrecoMax] = useState("");

  function buscar(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams({ finalidade });
    if (tipo) p.set("tipo", tipo);
    if (bairro) p.set("bairro", bairro);
    if (precoMax) p.set("precoMax", precoMax);
    router.push(`/imoveis?${p}`);
  }

  const sel = "w-full rounded-xl border border-black/10 bg-white px-3 py-3 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none";

  return (
    <form onSubmit={buscar} className="rounded-3xl bg-white p-3 shadow-2xl sm:p-4">
      <div className="mb-3 flex gap-1 rounded-full bg-brand-50 p-1 text-sm font-semibold sm:w-fit">
        {(["venda", "locacao"] as const).map((f) => (
          <button
            type="button"
            key={f}
            onClick={() => {
              setFinalidade(f);
              setPrecoMax("");
            }}
            className={`flex-1 rounded-full px-6 py-2 transition ${finalidade === f ? "bg-brand-700 text-white shadow" : "text-brand-700"}`}
          >
            {f === "venda" ? "Comprar" : "Alugar"}
          </button>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <select aria-label="Tipo de imóvel" value={tipo} onChange={(e) => setTipo(e.target.value)} className={sel}>
          <option value="">Todos os tipos</option>
          {tipos.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select aria-label="Bairro" value={bairro} onChange={(e) => setBairro(e.target.value)} className={sel}>
          <option value="">Todos os bairros</option>
          {bairros.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
        <select aria-label="Faixa de preço" value={precoMax} onChange={(e) => setPrecoMax(e.target.value)} className={sel}>
          {faixas[finalidade].map((f) => (
            <option key={f.label} value={f.v}>
              {f.label}
            </option>
          ))}
        </select>
        <button className="flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-8 py-3 font-semibold text-white hover:bg-accent-400 sm:col-span-2 lg:col-span-1">
          <Search className="h-4 w-4" /> Buscar
        </button>
      </div>
    </form>
  );
}
