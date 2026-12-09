"use client";
import { useState } from "react";
import { CheckCircle2, ImagePlus } from "lucide-react";
import { bairros, tipos } from "@/lib/data";

// Captação em 3 passos. Na fase 2, cada envio cria um lead de captação no CRM
// e as fotos sobem para o Storage do Supabase.
const passos = ["O imóvel", "Detalhes e fotos", "Seus contatos"];

export default function AnunciePage() {
  const [passo, setPasso] = useState(0);
  const [fotos, setFotos] = useState(0);
  const input = "w-full rounded-xl border border-black/10 bg-white px-3 py-3 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none";
  const label = "mb-1.5 block text-sm font-semibold";

  if (passo === 3) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand-600" />
        <h1 className="mt-4 font-display text-3xl font-semibold text-brand-900">Recebemos seu imóvel!</h1>
        <p className="mt-2 text-ink/60">Um corretor vai entrar em contato em até 1 dia útil para agendar a avaliação gratuita.</p>
        <p className="mt-6 text-xs text-ink/40">Protótipo: nada foi enviado.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="font-display text-4xl font-semibold text-brand-900">Anuncie seu imóvel</h1>
      <p className="mt-2 text-ink/60">Avaliação gratuita, fotos profissionais e divulgação no site e nos principais portais.</p>

      <ol className="mt-8 flex gap-2">
        {passos.map((p, n) => (
          <li key={p} className="flex-1">
            <div className={`h-1.5 rounded-full ${n <= passo ? "bg-brand-600" : "bg-black/10"}`} />
            <p className={`mt-2 text-xs font-semibold ${n === passo ? "text-brand-700" : "text-ink/40"}`}>
              {n + 1}. {p}
            </p>
          </li>
        ))}
      </ol>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setPasso(passo + 1);
        }}
        className="mt-8 space-y-5 rounded-2xl bg-white p-6 ring-1 ring-black/5"
      >
        {passo === 0 && (
          <>
            <div>
              <span className={label}>Você quer</span>
              <div className="grid grid-cols-3 gap-2">
                {["Vender", "Alugar", "Os dois"].map((o, n) => (
                  <label key={o} className="cursor-pointer rounded-xl border border-black/10 p-3 text-center text-sm font-medium has-[:checked]:border-brand-700 has-[:checked]:bg-brand-50">
                    <input type="radio" name="finalidade" defaultChecked={n === 0} className="sr-only" /> {o}
                  </label>
                ))}
              </div>
            </div>
            <label className="block">
              <span className={label}>Tipo</span>
              <select className={input} required>
                {tipos.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={label}>Bairro</span>
                <select className={input}>
                  {bairros.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                  <option>Outro</option>
                </select>
              </label>
              <label className="block">
                <span className={label}>Valor pretendido (opcional)</span>
                <input className={input} inputMode="numeric" placeholder="R$" />
              </label>
            </div>
          </>
        )}
        {passo === 1 && (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {["Área (m²)", "Quartos", "Banheiros", "Vagas"].map((c) => (
                <label key={c} className="block">
                  <span className={label}>{c}</span>
                  <input className={input} type="number" min={0} />
                </label>
              ))}
            </div>
            <label className="block">
              <span className={label}>Conte um pouco sobre o imóvel</span>
              <textarea className={input} rows={4} placeholder="Ex.: casa reformada em 2023, pátio grande, perto da escola..." />
            </label>
            <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-brand-100 p-8 text-center hover:border-brand-500">
              <ImagePlus className="h-8 w-8 text-brand-600" />
              <span className="text-sm font-semibold">{fotos ? `${fotos} foto(s) selecionada(s)` : "Adicionar fotos (opcional)"}</span>
              <span className="text-xs text-ink/50">Se preferir, nossa equipe tira as fotos na visita.</span>
              <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => setFotos(e.target.files?.length ?? 0)} />
            </label>
          </>
        )}
        {passo === 2 && (
          <>
            <label className="block">
              <span className={label}>Nome</span>
              <input className={input} required autoComplete="name" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={label}>WhatsApp</span>
                <input className={input} required inputMode="tel" autoComplete="tel" />
              </label>
              <label className="block">
                <span className={label}>E-mail (opcional)</span>
                <input className={input} type="email" autoComplete="email" />
              </label>
            </div>
            <label className="flex items-start gap-2 text-sm text-ink/70">
              <input type="checkbox" required className="mt-1 accent-brand-700" />
              Autorizo a Nova Casa a entrar em contato e usar estes dados para avaliar meu imóvel (LGPD).
            </label>
          </>
        )}
        <div className="flex justify-between pt-2">
          {passo > 0 ? (
            <button type="button" onClick={() => setPasso(passo - 1)} className="rounded-xl px-5 py-3 text-sm font-semibold text-ink/60">
              Voltar
            </button>
          ) : (
            <span />
          )}
          <button className="rounded-xl bg-brand-700 px-8 py-3 font-semibold text-white hover:bg-brand-600">
            {passo === 2 ? "Enviar" : "Continuar"}
          </button>
        </div>
      </form>
    </div>
  );
}
