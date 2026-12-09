import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

export const metadata: Metadata = { title: "Proposta: novo site" };

const hoje = [
  "Links quebrados (Simuladores, Localizar, redes sociais, \"Conheça-nos\")",
  "Fotos dos imóveis demoram ou não carregam",
  "Títulos com sobras do sistema (\"- Selecione - Bairro\") e erros de preço",
  "Sem filtro de faixa de preço nem de área",
  "Sem mapa dos imóveis",
  "Simulador de financiamento são só links para os bancos",
  "4 telefones e vários WhatsApps sem dizer qual usar",
  "\"Minha Lista\" aparece vazia e confusa",
];

const novo = [
  "Busca com filtros de preço, área, quartos e vagas, e o link da busca pode ser compartilhado",
  "Mapa com o preço em cada pin, sincronizado com a lista",
  "Fotos otimizadas automaticamente (rápido até no 4G)",
  "Simulador SAC/PRICE dentro da página do imóvel",
  "WhatsApp que já leva o código do imóvel e cai no setor certo",
  "Favoritos com comparação lado a lado e envio da lista no WhatsApp",
  "Agendamento de visita e captação de imóveis em passos",
  "SEO local: páginas por bairro e tipo, dados estruturados para o Google",
];


export default function PropostaPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-sm font-semibold tracking-[0.2em] text-accent-500 uppercase">Proposta para a Nova Casa Imóveis</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-brand-900 sm:text-5xl">Um site novo, feito para vender.</h1>
      <p className="mt-4 max-w-3xl text-lg text-ink/70">
        Um site moderno, rápido e feito sob medida para a Nova Casa, com a mesma função do atual e muito mais fácil de usar,
        principalmente no celular.
      </p>
      <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3 font-semibold text-white">
        Ver o protótipo navegável <ArrowRight className="h-4 w-4" />
      </Link>

      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
          <h2 className="text-lg font-semibold">Site atual</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {hoje.map((t) => (
              <li key={t} className="flex gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-brand-700 p-6 text-white">
          <h2 className="text-lg font-semibold">Site novo</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {novo.map((t) => (
              <li key={t} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>


      <section className="mt-16 rounded-2xl bg-white p-6 ring-1 ring-black/5">
        <h2 className="text-lg font-semibold">Por que um site novo</h2>
        <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <li><strong>Feito para a Nova Casa:</strong> visual, filtros e páginas pensados para quem procura imóvel em Caçador e região.</li>
          <li><strong>Mais contatos:</strong> o WhatsApp já chega com o código do imóvel e no setor certo, sem o cliente se perder.</li>
          <li><strong>Pensado para o celular:</strong> a maioria das buscas por imóvel hoje começa no telefone.</li>
          <li><strong>Aparece melhor no Google:</strong> páginas rápidas e organizadas por bairro e tipo de imóvel.</li>
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-lg font-semibold">O que precisamos da Nova Casa para começar</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink/80">
          <li>Logo em alta resolução e cores da marca</li>
          <li>Exportação dos imóveis e fotos da Widesys (ou acesso para extrair)</li>
          <li>Lista de corretores com WhatsApp e foto, e qual número atende venda e qual atende locação</li>
          <li>Acesso ao domínio novacasa.net.br (para apontar o site novo no lançamento)</li>
          <li>Uma conversa de 1 hora sobre como a equipe atende os leads hoje</li>
        </ol>
      </section>
    </div>
  );
}
