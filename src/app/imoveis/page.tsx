import type { Metadata } from "next";
import { Suspense } from "react";
import { Busca } from "@/components/Busca";

export const metadata: Metadata = {
  title: "Imóveis à venda e para alugar em Caçador",
};

export default function ImoveisPage() {
  return (
    <Suspense>
      <Busca />
    </Suspense>
  );
}
