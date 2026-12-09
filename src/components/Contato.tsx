"use client";
import { useState } from "react";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import type { Imovel } from "@/lib/data";
import { site, whatsappLink } from "@/lib/config";
import { brl } from "@/lib/format";

// Card de contato da página do imóvel. O WhatsApp já leva o REF e vai para o
// número certo (venda x locação). O formulário vira lead no CRM (fase 2).
export function Contato({ i }: { i: Imovel }) {
  const [enviado, setEnviado] = useState(false);
  const numero = i.finalidade === "venda" ? site.whatsapp.venda : site.whatsapp.locacao;
  const msg = `Olá! Tenho interesse no imóvel REF ${i.ref}: ${i.titulo} (${brl(i.preco)}). Pode me passar mais informações?`;
  const input = "w-full rounded-xl border border-black/10 px-3 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none";

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-black/5">
      <p className="text-sm text-ink/60">Gostou? Fale com a gente</p>
      <a
        href={whatsappLink(numero, msg)}
        target="_blank"
        rel="noopener"
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-semibold text-white hover:brightness-95"
      >
        <MessageCircle className="h-5 w-5" /> Chamar no WhatsApp
      </a>
      <a href={`tel:${site.telefone.replace(/\D/g, "")}`} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 py-3 text-sm font-semibold hover:bg-brand-50">
        <Phone className="h-4 w-4" /> {site.telefone}
      </a>

      <div className="my-5 h-px bg-black/5" />

      {enviado ? (
        <div className="rounded-xl bg-brand-50 p-4 text-center text-sm">
          <CalendarCheck className="mx-auto mb-2 h-8 w-8 text-brand-700" />
          <p className="font-semibold">Pedido recebido!</p>
          <p className="text-ink/60">Um corretor vai confirmar a visita com você em breve.</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setEnviado(true);
          }}
          className="space-y-2"
        >
          <p className="font-semibold">Agendar uma visita</p>
          <input required className={input} placeholder="Seu nome" autoComplete="name" />
          <input required className={input} placeholder="WhatsApp" inputMode="tel" autoComplete="tel" />
          <div className="grid grid-cols-2 gap-2">
            <input className={input} type="date" aria-label="Data preferida" />
            <select className={input} aria-label="Período">
              <option>Manhã</option>
              <option>Tarde</option>
              <option>Sábado</option>
            </select>
          </div>
          <button className="w-full rounded-xl bg-brand-700 py-3 font-semibold text-white hover:bg-brand-600">Quero visitar</button>
          <p className="text-center text-[11px] text-ink/40">Protótipo: nada é enviado.</p>
        </form>
      )}
    </div>
  );
}
