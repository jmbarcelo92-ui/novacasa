import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mt-20 bg-brand-900 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm">
            Ajudando famílias de Caçador e região a encontrar o imóvel certo, para comprar ou alugar.
          </p>
          <p className="mt-4 text-xs text-white/50">{site.creci}</p>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Imóveis</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/imoveis?finalidade=venda" className="hover:text-white">Comprar</Link></li>
            <li><Link href="/imoveis?finalidade=locacao" className="hover:text-white">Alugar</Link></li>
            <li><Link href="/anuncie" className="hover:text-white">Anuncie seu imóvel</Link></li>
            <li><Link href="/favoritos" className="hover:text-white">Meus favoritos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Fale com a gente</h3>
          <ul className="space-y-2 text-sm">
            <li>Vendas e atendimento: {site.telefone}</li>
            <li>Locação: WhatsApp exclusivo</li>
            <li>{site.email}</li>
            <li className="text-white/60">{site.endereco}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
        Protótipo de demonstração. Imóveis e valores fictícios.
      </div>
    </footer>
  );
}
