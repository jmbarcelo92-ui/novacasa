import type { NextConfig } from "next";

// O site é publicado como arquivos estáticos no GitHub Pages, que serve o
// projeto em /<nome-do-repositório>. O workflow passa esse caminho em BASE_PATH;
// rodando localmente fica vazio.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
