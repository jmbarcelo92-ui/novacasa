import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo-novacasa.png";

// Logo oficial (tirado do site atual). Sobre fundo escuro vai num "selo" branco
// para manter as cores originais.
export function Logo({ light = false }: { light?: boolean }) {
  const img = (
    <Image src={logo} alt="Nova Casa Imobiliária & Construtora" priority className="h-9 w-auto sm:h-10" />
  );
  return (
    <Link href="/" aria-label="Nova Casa, página inicial" className={light ? "inline-block rounded-xl bg-white px-4 py-3" : "inline-block"}>
      {img}
    </Link>
  );
}
