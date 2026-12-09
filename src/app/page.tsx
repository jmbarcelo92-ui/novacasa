import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, Calculator, Home as HomeIcon, KeyRound, Map } from "lucide-react";
import { HeroSearch } from "@/components/HeroSearch";
import { PropertyCard } from "@/components/PropertyCard";
import { bairros, imoveis } from "@/lib/data";

function Secao({ titulo, sub, href, children }: { titulo: string; sub: string; href: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-brand-900">{titulo}</h2>
          <p className="mt-1 text-ink/60">{sub}</p>
        </div>
        <Link href={href} className="hidden items-center gap-1 text-sm font-semibold text-brand-700 hover:underline sm:flex">
          Ver todos <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const recentes = [...imoveis].sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));
  const venda = recentes.filter((i) => i.finalidade === "venda").slice(0, 3);
  const aluguel = recentes.filter((i) => i.finalidade === "locacao").slice(0, 3);
  const baixou = imoveis.filter((i) => i.precoAnterior || i.selo === "Oportunidade").slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=70"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/90 via-brand-900/70 to-brand-900/20" />
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-24 sm:pt-28">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-accent-400 uppercase">Caçador e região</p>
          <h1 className="max-w-2xl font-display text-4xl leading-tight font-semibold text-white sm:text-6xl">
            O lugar certo pra sua próxima história.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Casas, apartamentos e terrenos para comprar ou alugar, com atendimento de quem conhece cada bairro.
          </p>
          <div className="mt-10 max-w-4xl">
            <HeroSearch />
          </div>
        </div>
      </section>

      <Secao titulo="Acabaram de chegar" sub="Imóveis à venda anunciados nos últimos dias" href="/imoveis?finalidade=venda">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {venda.map((i) => (
            <PropertyCard key={i.ref} i={i} />
          ))}
        </div>
      </Secao>

      <Secao titulo="Oportunidades" sub="Baixaram de preço ou estão abaixo do mercado" href="/imoveis?finalidade=venda">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {baixou.map((i) => (
            <PropertyCard key={i.ref} i={i} />
          ))}
        </div>
      </Secao>

      <Secao titulo="Para alugar" sub="Pronto para morar ou montar seu negócio" href="/imoveis?finalidade=locacao">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aluguel.map((i) => (
            <PropertyCard key={i.ref} i={i} />
          ))}
        </div>
      </Secao>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <h2 className="mb-6 font-display text-3xl font-semibold text-brand-900">Busque por bairro</h2>
        <div className="flex flex-wrap gap-2">
          {bairros.map((b) => (
            <Link
              key={b}
              href={`/imoveis?bairro=${encodeURIComponent(b)}`}
              className="rounded-full border border-brand-100 bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-500 hover:text-brand-700"
            >
              {b} <span className="text-ink/40">· {imoveis.filter((i) => i.bairro === b).length}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { icon: Map, t: "Busca no mapa", d: "Veja onde fica cada imóvel e o que tem por perto." },
            { icon: Calculator, t: "Simule o financiamento", d: "Parcela estimada direto na página do imóvel." },
            { icon: BellRing, t: "Avisamos você", d: "Diga o que procura e receba quando entrar algo novo." },
            { icon: KeyRound, t: "Anuncie com a gente", d: "Avaliação gratuita e divulgação nos maiores portais." },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
              <c.icon className="h-8 w-8 text-accent-500" />
              <h3 className="mt-4 font-semibold">{c.t}</h3>
              <p className="mt-1 text-sm text-ink/60">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-700 p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div>
            <HomeIcon className="mb-3 h-8 w-8 text-accent-400" />
            <h2 className="font-display text-3xl font-semibold">Quer vender ou alugar seu imóvel?</h2>
            <p className="mt-2 text-white/80">Cadastre em 2 minutos. A gente avalia e cuida de tudo.</p>
          </div>
          <Link href="/anuncie" className="rounded-full bg-accent-500 px-8 py-4 font-semibold hover:bg-accent-400">
            Anunciar meu imóvel
          </Link>
        </div>
      </section>
    </>
  );
}
