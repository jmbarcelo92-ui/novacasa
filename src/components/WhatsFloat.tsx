"use client";
import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { site, whatsappLink } from "@/lib/config";

// Um botão só, que pergunta o assunto e manda para o número certo.
const opcoes = [
  { label: "Quero comprar", num: site.whatsapp.venda, msg: "Olá! Estou procurando um imóvel para comprar." },
  { label: "Quero alugar", num: site.whatsapp.locacao, msg: "Olá! Estou procurando um imóvel para alugar." },
  { label: "Quero anunciar meu imóvel", num: site.whatsapp.venda, msg: "Olá! Gostaria de anunciar meu imóvel com a Nova Casa." },
];

export function WhatsFloat() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed right-4 bottom-4 z-[1001] flex flex-col items-end gap-2">
      {open && (
        <div className="w-64 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/5">
          <p className="px-2 pb-2 text-sm font-semibold">Sobre o que você quer falar?</p>
          {opcoes.map((o) => (
            <a
              key={o.label}
              href={whatsappLink(o.num, o.msg)}
              target="_blank"
              rel="noopener"
              className="block rounded-xl px-3 py-2.5 text-sm hover:bg-brand-50"
            >
              {o.label}
            </a>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
        aria-label="Falar pelo WhatsApp"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}
