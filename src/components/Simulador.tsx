"use client";
import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { brl, brl2 } from "@/lib/format";

// Estimativa simples. Não inclui seguros (MIP/DFI) nem taxa de administração.
export function Simulador({ preco }: { preco: number }) {
  const [entradaPct, setEntradaPct] = useState(20);
  const [anos, setAnos] = useState(30);
  const [juros, setJuros] = useState(11.5);
  const [sistema, setSistema] = useState<"SAC" | "PRICE">("SAC");

  const r = useMemo(() => {
    const financiado = preco * (1 - entradaPct / 100);
    const n = anos * 12;
    const i = Math.pow(1 + juros / 100, 1 / 12) - 1;
    if (sistema === "PRICE") {
      const p = (financiado * i) / (1 - Math.pow(1 + i, -n));
      return { financiado, primeira: p, ultima: p, total: p * n };
    }
    const amort = financiado / n;
    const primeira = amort + financiado * i;
    const ultima = amort + amort * i;
    return { financiado, primeira, ultima, total: ((primeira + ultima) / 2) * n };
  }, [preco, entradaPct, anos, juros, sistema]);

  const renda = r.primeira / 0.3;

  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
      <h2 className="flex items-center gap-2 text-xl font-semibold">
        <Calculator className="h-5 w-5 text-accent-500" /> Simule o financiamento
      </h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="flex justify-between font-medium">
            Entrada <span className="text-brand-700">{entradaPct}% · {brl(preco * (entradaPct / 100))}</span>
          </span>
          <input type="range" min={10} max={80} step={5} value={entradaPct} onChange={(e) => setEntradaPct(+e.target.value)} className="mt-2 w-full accent-brand-700" />
        </label>
        <label className="block text-sm">
          <span className="flex justify-between font-medium">
            Prazo <span className="text-brand-700">{anos} anos</span>
          </span>
          <input type="range" min={5} max={35} step={1} value={anos} onChange={(e) => setAnos(+e.target.value)} className="mt-2 w-full accent-brand-700" />
        </label>
        <label className="block text-sm">
          <span className="flex justify-between font-medium">
            Juros ao ano <span className="text-brand-700">{juros.toFixed(1)}%</span>
          </span>
          <input type="range" min={7} max={15} step={0.1} value={juros} onChange={(e) => setJuros(+e.target.value)} className="mt-2 w-full accent-brand-700" />
        </label>
        <div className="text-sm">
          <span className="font-medium">Sistema</span>
          <div className="mt-2 flex gap-2">
            {(["SAC", "PRICE"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSistema(s)}
                className={`flex-1 rounded-lg border py-1.5 font-semibold ${sistema === s ? "border-brand-700 bg-brand-700 text-white" : "border-black/10"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 grid gap-3 rounded-xl bg-brand-50 p-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-ink/60">{sistema === "SAC" ? "1ª parcela" : "Parcela fixa"}</p>
          <p className="text-2xl font-bold text-brand-700">{brl2(r.primeira)}</p>
          {sistema === "SAC" && <p className="text-xs text-ink/60">última: {brl2(r.ultima)}</p>}
        </div>
        <div>
          <p className="text-xs text-ink/60">Valor financiado</p>
          <p className="text-lg font-semibold">{brl(r.financiado)}</p>
        </div>
        <div>
          <p className="text-xs text-ink/60">Renda familiar sugerida</p>
          <p className="text-lg font-semibold">{brl(renda)}</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink/50">
        Simulação estimada, sem seguros e taxas. A aprovação e as condições finais dependem do banco. Nossa equipe ajuda você a
        comparar Caixa, Itaú, Bradesco, Santander e Banrisul.
      </p>
    </div>
  );
}
