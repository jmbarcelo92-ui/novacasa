import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

export const metadata: Metadata = { title: "Proposta: novo site e CRM" };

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

const fases = [
  {
    n: "Fase 1",
    t: "Site novo",
    prazo: "4 a 6 semanas",
    itens: [
      "Tudo o que está neste protótipo, ligado a um banco de dados real",
      "Painel simples para cadastrar imóveis e fotos",
      "Migração dos imóveis atuais, mantendo os códigos REF",
      "Redirecionamento das URLs antigas (não perde posição no Google)",
      "Páginas de empreendimentos, empresa, equipe e blog",
    ],
  },
  {
    n: "Fase 2",
    t: "CRM de vendas",
    prazo: "+6 a 8 semanas",
    itens: [
      "Todos os leads num lugar só: site, WhatsApp, portais e Instagram/Facebook",
      "Distribuição automática entre corretores (rodízio)",
      "Funil em kanban: Lead → Atendimento → Visita → Proposta → Fechado",
      "Agenda de visitas e tarefas, com lembrete",
      "Controle de chaves e cadastro de proprietários",
      "Painel do gestor: leads por origem, tempo de resposta, conversão por corretor",
      "Acesso por perfil (corretor vê os seus, gestor vê tudo)",
    ],
  },
  {
    n: "Fase 3",
    t: "Crescimento",
    prazo: "contínuo",
    itens: [
      "Publicação automática no ZAP, VivaReal, OLX e ImovelWeb",
      "\"Imóvel pra você\": avisa o cliente quando entra um imóvel compatível",
      "Propostas e contratos de venda com assinatura digital",
      "IA que escreve a descrição do anúncio a partir das fotos e dados",
      "Atendente de WhatsApp com IA que qualifica e agenda visitas",
      "App (PWA) para o corretor usar no celular",
    ],
  },
  {
    n: "Fase 4",
    t: "Locação completa (futuro)",
    prazo: "a definir",
    itens: [
      "Contratos de aluguel, reajustes e renovações",
      "Boletos, repasses ao proprietário e DIMOB",
      "Vistoria pelo celular com fotos e laudo",
      "Até lá, a locação financeira continua na Widesys",
    ],
  },
];

export default function PropostaPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-sm font-semibold tracking-[0.2em] text-accent-500 uppercase">Proposta para a Nova Casa Imóveis</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-brand-900 sm:text-5xl">Um site que vende, e um CRM que não deixa lead escapar.</h1>
      <p className="mt-4 max-w-3xl text-lg text-ink/70">
        Um sistema próprio, feito sob medida para a rotina da imobiliária, que cresce em fases. Primeiro um site moderno com a mesma
        função do atual, depois o CRM completo para a equipe.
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

      <section className="mt-16">
        <h2 className="font-display text-3xl font-semibold text-brand-900">Como vamos construir</h2>
        <div className="mt-8 space-y-4">
          {fases.map((f) => (
            <div key={f.n} className="grid gap-4 rounded-2xl bg-white p-6 ring-1 ring-black/5 md:grid-cols-[200px_1fr]">
              <div>
                <p className="text-sm font-semibold text-accent-500">{f.n}</p>
                <h3 className="text-xl font-semibold">{f.t}</h3>
                <p className="mt-1 text-sm text-ink/50">{f.prazo}</p>
              </div>
              <ul className="grid gap-2 text-sm sm:grid-cols-2">
                {f.itens.map((t) => (
                  <li key={t} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink/50">Prazos estimados, a confirmar depois do levantamento com a equipe.</p>
      </section>

      <section className="mt-16 rounded-2xl bg-white p-6 ring-1 ring-black/5">
        <h2 className="text-lg font-semibold">Por que sistema próprio</h2>
        <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <li><strong>Os dados são da imobiliária:</strong> imóveis, clientes e histórico ficam num banco seu, exportável a qualquer momento.</li>
          <li><strong>Feito para o seu jeito de trabalhar:</strong> o funil, os campos e os relatórios seguem a rotina da equipe.</li>
          <li><strong>Tecnologia atual:</strong> Next.js + Supabase, rápido, seguro e com custo de hospedagem baixo.</li>
          <li><strong>Sem migração traumática:</strong> a locação continua na Widesys até a Fase 4. Nada para de funcionar.</li>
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
