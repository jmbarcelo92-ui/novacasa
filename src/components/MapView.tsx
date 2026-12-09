"use client";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Link from "next/link";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import type { Imovel } from "@/lib/data";

// Pin com o preço curto, estilo portal. Destaca quando o card correspondente está em hover.
function pin(i: Imovel, ativo: boolean) {
  const v = i.finalidade === "locacao" ? `${(i.preco / 1000).toFixed(1)}k` : i.preco >= 1e6 ? `${(i.preco / 1e6).toFixed(1)}M` : `${Math.round(i.preco / 1000)}k`;
  const bg = ativo ? "#1ba9cf" : "#094d7d";
  return L.divIcon({
    className: "",
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html: `<div style="position:absolute;white-space:nowrap;background:${bg};color:#fff;font:600 12px/1 system-ui;padding:7px 9px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.3);transform:translate(-50%,-100%) scale(${ativo ? 1.15 : 1});transition:transform .15s">R$ ${v}</div>`,
  });
}

// Reenquadra quando os resultados mudam e quando o mapa muda de tamanho
// (ex.: estava escondido no celular e o usuário tocou em "Ver no mapa").
function Enquadrar({ itens }: { itens: Imovel[] }) {
  const map = useMap();
  useEffect(() => {
    const fit = () => {
      map.invalidateSize();
      if (itens.length) map.fitBounds(L.latLngBounds(itens.map((i) => [i.lat, i.lng])), { padding: [50, 50], maxZoom: 15 });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(map.getContainer());
    return () => ro.disconnect();
  }, [itens, map]);
  return null;
}

export default function MapView({ itens, ativo }: { itens: Imovel[]; ativo?: string | null }) {
  return (
    <MapContainer center={[-26.7757, -51.015]} zoom={13} scrollWheelZoom className="h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Enquadrar itens={itens} />
      {itens.map((i) => (
        <Marker key={i.ref} position={[i.lat, i.lng]} icon={pin(i, ativo === i.ref)} zIndexOffset={ativo === i.ref ? 1000 : 0}>
          <Popup>
            <Link href={`/imovel/${i.ref}`} style={{ color: "inherit", textDecoration: "none" }}>
              <img src={i.fotos[0]} alt="" style={{ width: 200, height: 120, objectFit: "cover", borderRadius: 8 }} />
              <strong style={{ display: "block", marginTop: 6 }}>{i.titulo}</strong>
              <span>{i.bairro}</span>
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
