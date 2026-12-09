"use client";
import dynamic from "next/dynamic";
import type { Imovel } from "@/lib/data";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-brand-50" />,
});

export function MiniMapa({ i }: { i: Imovel }) {
  return (
    <div className="h-72 overflow-hidden rounded-2xl ring-1 ring-black/5">
      <MapView itens={[i]} />
    </div>
  );
}
