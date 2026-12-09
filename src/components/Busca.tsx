"use client";
import dynamic from "next/dynamic";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { List, Map as MapIcon, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import { bairros, filtrar, imoveis, tipos, type Filtros } from "@/lib/data";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-brand-50" />,
});

function lerFiltros(sp: URLSearchParams): Filtros {
  const n = (k: string) => (sp.get(k) ? Number(sp.get(k)) : undefined);
  return {
    finalidade: (sp.get("finalidade") as Filtros["finalidade"]) || undefined,
    tipo: sp.get("tipo") || undefined,
    bairro: sp.get("bairro") || undefined,
    precoMin: n("precoMin"),
    precoMax: n("precoMax"),
    quartos: n("quartos"),
    vagas: n("vagas"),
    areaMin: n("areaMin"),
    q: sp.get("q") || undefined,
    ordem: (sp.get("ordem") as Filtros["ordem"]) || undefined,
  };
}

export function Busca() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const f = lerFiltros(sp);
  const itens = useMemo(() => filtrar(imoveis, f), [sp]); // eslint-disable-line react-hooks/exhaustive-deps
  const [ativo, setAtivo] = useState<string | null>(null);
  const [painel, setPainel] = useState(false);
  const [modoMapa, setModoMapa] = useState(false);

  // Os filtros vivem na URL: dá pra copiar o link e mandar no WhatsApp.
  function set(k: string, v: string | number | undefined) {
    const p = new URLSearchParams(sp);
    if (v === undefined || v === "") p.delete(k);
    else p.set(k, String(v));
    router.replace(`${pathname}?${p}`, { scroll: false });
  }

  const input = "w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none";
  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-medium ${on ? "border-brand-700 bg-brand-700 text-white" : "border-black/10 bg-white hover:border-brand-500"}`;

  // key: remonta os campos de texto quando a URL muda (ex.: "Limpar filtros").
  const filtrosUI = (
    <div className="space-y-5" key={sp.toString()}>
      <div>
        <p className="mb-2 text-sm font-semibold">Finalidade</p>
        <div className="flex flex-wrap gap-2">
          {[
            ["", "Todos"],
            ["venda", "Comprar"],
            ["locacao", "Alugar"],
          ].map(([v, l]) => (
            <button key={v} className={chip((f.finalidade ?? "") === v)} onClick={() => set("finalidade", v)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold">Tipo</span>
        <select className={input} value={f.tipo ?? ""} onChange={(e) => set("tipo", e.target.value)}>
          <option value="">Todos</option>
          {tipos.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold">Bairro</span>
        <select className={input} value={f.bairro ?? ""} onChange={(e) => set("bairro", e.target.value)}>
          <option value="">Todos</option>
          {bairros.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <div>
        <p className="mb-2 text-sm font-semibold">Preço (R$)</p>
        <div className="grid grid-cols-2 gap-2">
          <input className={input} type="number" inputMode="numeric" placeholder="Mínimo" defaultValue={f.precoMin} onBlur={(e) => set("precoMin", e.target.value)} />
          <input className={input} type="number" inputMode="numeric" placeholder="Máximo" defaultValue={f.precoMax} onBlur={(e) => set("precoMax", e.target.value)} />
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">Quartos</p>
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4].map((q) => (
            <button key={q} className={chip((f.quartos ?? 0) === q)} onClick={() => set("quartos", q || undefined)}>
              {q === 0 ? "Todos" : `${q}+`}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">Vagas</p>
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3].map((q) => (
            <button key={q} className={chip((f.vagas ?? 0) === q)} onClick={() => set("vagas", q || undefined)}>
              {q === 0 ? "Todas" : `${q}+`}
            </button>
          ))}
        </div>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold">Área mínima (m²)</span>
        <input className={input} type="number" inputMode="numeric" placeholder="Ex.: 80" defaultValue={f.areaMin} onBlur={(e) => set("areaMin", e.target.value)} />
      </label>
      <button onClick={() => router.replace(pathname)} className="text-sm font-semibold text-brand-700 hover:underline">
        Limpar filtros
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          key={f.q}
          className={`${input} basis-full sm:max-w-sm sm:basis-auto sm:flex-1`}
          placeholder="Buscar por código (ex.: NC1042), bairro ou característica"
          defaultValue={f.q}
          onKeyDown={(e) => e.key === "Enter" && set("q", (e.target as HTMLInputElement).value)}
        />
        <button onClick={() => setPainel(true)} className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm font-semibold lg:hidden">
          <SlidersHorizontal className="h-4 w-4" /> Filtros
        </button>
        <select className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm" value={f.ordem ?? "recentes"} onChange={(e) => set("ordem", e.target.value === "recentes" ? undefined : e.target.value)}>
          <option value="recentes">Mais recentes</option>
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
        </select>
        <p className="text-sm text-ink/60">
          <strong className="text-ink">{itens.length}</strong> imóve{itens.length === 1 ? "l" : "is"} encontrado{itens.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] xl:grid-cols-[260px_1fr_minmax(380px,40%)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl bg-white p-5 ring-1 ring-black/5">{filtrosUI}</div>
        </aside>

        <div className={modoMapa ? "hidden xl:block" : ""}>
          {itens.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-black/5">
              <p className="font-semibold">Nenhum imóvel com esses filtros.</p>
              <p className="mt-1 text-sm text-ink/60">Tente ampliar a faixa de preço ou trocar o bairro.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 2xl:grid-cols-2">
              {itens.map((i) => (
                <PropertyCard key={i.ref} i={i} onHover={setAtivo} />
              ))}
            </div>
          )}
        </div>

        <div className={`${modoMapa ? "block" : "hidden"} h-[calc(100vh-10rem)] overflow-hidden rounded-2xl ring-1 ring-black/5 lg:col-start-2 xl:sticky xl:top-24 xl:col-start-3 xl:block`}>
          <MapView itens={itens} ativo={ativo} />
        </div>
      </div>

      <button
        onClick={() => setModoMapa(!modoMapa)}
        className="fixed bottom-4 left-1/2 z-[1001] flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-xl xl:hidden"
      >
        {modoMapa ? <List className="h-4 w-4" /> : <MapIcon className="h-4 w-4" />}
        {modoMapa ? "Ver lista" : "Ver no mapa"}
      </button>

      {painel && (
        <div className="fixed inset-0 z-[1002] flex lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setPainel(false)} />
          <div className="relative ml-auto h-full w-full max-w-sm overflow-y-auto bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Filtros</h2>
              <button onClick={() => setPainel(false)} aria-label="Fechar filtros">
                <X />
              </button>
            </div>
            {filtrosUI}
            <button onClick={() => setPainel(false)} className="mt-6 w-full rounded-xl bg-brand-700 py-3 font-semibold text-white">
              Ver {itens.length} imóveis
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
