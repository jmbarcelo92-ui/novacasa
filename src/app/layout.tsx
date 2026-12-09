import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsFloat } from "@/components/WhatsFloat";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  title: { default: "Nova Casa Imobiliária & Construtora | Caçador - SC", template: "%s | Nova Casa" },
  description: "Casas, apartamentos, terrenos e salas comerciais para comprar e alugar em Caçador - SC.",
  // Protótipo publicado só para apresentação: fora do Google para não concorrer com o site oficial.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${jakarta.variable} ${montserrat.variable} font-sans antialiased`}>
        <div className="bg-ink px-4 py-1.5 text-center text-xs font-medium text-white">
          Protótipo de demonstração do novo site. Imóveis, valores e contatos são fictícios.
        </div>
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <WhatsFloat />
      </body>
    </html>
  );
}
