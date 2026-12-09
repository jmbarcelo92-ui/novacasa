import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronLeft, MapPin, Share2 } from "lucide-react";
import { Contato } from "@/components/Contato";
import { FavButton } from "@/components/FavButton";
import { Galeria } from "@/components/Galeria";
import { MiniMapa } from "@/components/MiniMapa";
import { Preco, PropertyCard, Specs } from "@/components/PropertyCard";
import { Simulador } from "@/components/Simulador";
import { getImovel, imoveis, semelhantes } from "@/lib/data";
import { brl } from "@/lib/format";
import { whatsappLink } from "@/lib/config";

type Props = { params: Promise<{ ref: string }> };

export function generateStaticParams() {
  return imoveis.map((i) => ({ ref: i.ref }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getImovel((await params).ref);
  if (!i) return {};
  return {
    title: `${i.titulo} - REF ${i.ref}`,
    description: `${i.tipo} ${i.finalidade === "venda" ? "à venda" : "para alugar"} no bairro ${i.bairro}, ${i.cidade}. ${i.area} m², ${brl(i.preco)}.`,
    openGraph: { images: [i.fotos[0]] },
  };
}

export default async function ImovelPage({ params }: Props) {
  const i = getImovel((await params).ref);
  if (!i) notFound();

  // Dados estruturados para o Google entender o anúncio.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: i.titulo,
    image: i.fotos,
    datePosted: i.criadoEm,
    offers: { "@type": "Offer", price: i.preco, priceCurrency: "BRL" },
    address: { "@type": "PostalAddress", addressLocality: i.cidade, addressRegion: "SC", streetAddress: i.bairro },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mb-4 flex items-center justify-between">
        <Link href={`/imoveis?finalidade=${i.finalidade}`} className="flex items-center gap-1 text-sm font-medium text-ink/70 hover:text-brand-700">
          <ChevronLeft className="h-4 w-4" /> Voltar para a busca
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("", `Olha esse imóvel da Nova Casa: ${i.titulo} - REF ${i.ref}`)}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium hover:bg-brand-50"
          >
            <Share2 className="h-4 w-4" /> Compartilhar
          </a>
          <FavButton refCode={i.ref} className="ring-1 ring-black/10" />
        </div>
      </div>

      <Galeria fotos={i.fotos} titulo={i.titulo} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">{i.finalidade === "venda" ? "Venda" : "Aluguel"}</span>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">{i.tipo}</span>
              {i.selo && <span className="rounded-full bg-accent-500 px-3 py-1 text-white">{i.selo}</span>}
              {i.financiavel && <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">Aceita financiamento</span>}
              <span className="rounded-full px-3 py-1 text-ink/50">REF {i.ref}</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold text-brand-900 sm:text-4xl">{i.titulo}</h1>
            <p className="mt-2 flex items-center gap-1 text-ink/60">
              <MapPin className="h-4 w-4" /> {i.bairro}, {i.cidade} - SC
            </p>
            <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-2">
              <Preco i={i} big />
              {i.condominio && <p className="text-sm text-ink/60">Condomínio {brl(i.condominio)}/mês</p>}
            </div>
            <Specs i={i} className="mt-5 rounded-2xl bg-white p-4 text-base ring-1 ring-black/5" />
          </div>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Sobre o imóvel</h2>
            <p className="leading-relaxed text-ink/80">{i.descricao}</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Características</h2>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {i.caracteristicas.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-brand-600" /> {c}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-1 text-xl font-semibold">Localização</h2>
            <p className="mb-3 text-sm text-ink/60">Localização aproximada. O endereço exato é passado no agendamento da visita.</p>
            <MiniMapa i={i} />
          </section>

          {i.finalidade === "venda" && i.financiavel && <Simulador preco={i.preco} />}
        </div>

        <aside>
          <div className="lg:sticky lg:top-24">
            <Contato i={i} />
          </div>
        </aside>
      </div>

      <section className="pt-16">
        <h2 className="mb-6 font-display text-3xl font-semibold text-brand-900">Imóveis parecidos</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {semelhantes(i).map((s) => (
            <PropertyCard key={s.ref} i={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
