// Dados FICTÍCIOS para o protótipo. Na versão real vêm do Supabase.

export type Finalidade = "venda" | "locacao";
export type Tipo = "Apartamento" | "Casa" | "Sobrado" | "Sala comercial" | "Terreno" | "Barracão";

export interface Imovel {
  ref: string;
  titulo: string;
  finalidade: Finalidade;
  tipo: Tipo;
  bairro: string;
  cidade: string;
  preco: number;
  precoAnterior?: number;
  condominio?: number;
  area: number;
  quartos: number;
  suites: number;
  banheiros: number;
  vagas: number;
  lat: number;
  lng: number;
  fotos: string[];
  descricao: string;
  caracteristicas: string[];
  selo?: "Oportunidade" | "Novo" | "Exclusivo";
  financiavel: boolean;
  criadoEm: string;
}

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;

const interiores = [
  u("1502672260266-1c1ef2d93688"),
  u("1484154218962-a197022b5858"),
  u("1505691938895-1758d7feb511"),
  u("1522708323590-d24dbb6b0267"),
  u("1586023492125-27b2c045efd7"),
  u("1616594039964-ae9021a400a0"),
];

export const bairros = [
  "Centro",
  "Martello",
  "Bello",
  "Berger",
  "Reunidas",
  "Santa Catarina",
  "Nossa Senhora Salete",
  "São Cristóvão",
];

export const tipos: Tipo[] = ["Apartamento", "Casa", "Sobrado", "Sala comercial", "Terreno", "Barracão"];

export const imoveis: Imovel[] = [
  {
    ref: "NC1042",
    titulo: "Apartamento 3 quartos com sacada gourmet no Centro",
    finalidade: "venda",
    tipo: "Apartamento",
    bairro: "Centro",
    cidade: "Caçador",
    preco: 689000,
    condominio: 580,
    area: 112,
    quartos: 3,
    suites: 1,
    banheiros: 2,
    vagas: 2,
    lat: -26.7752,
    lng: -51.0128,
    fotos: [u("1560448204-e02f11c3d0e2"), ...interiores.slice(0, 4)],
    descricao:
      "Apartamento amplo, de frente, com sacada gourmet e churrasqueira. A duas quadras da Praça Central, perto de mercado, escolas e bancos. Prédio com elevador e salão de festas.",
    caracteristicas: ["Sacada", "Churrasqueira", "Elevador", "Salão de festas", "Mobiliado", "Averbado"],
    selo: "Exclusivo",
    financiavel: true,
    criadoEm: "2026-10-12",
  },
  {
    ref: "NC1038",
    titulo: "Casa térrea com pátio amplo no Martello",
    finalidade: "venda",
    tipo: "Casa",
    bairro: "Martello",
    cidade: "Caçador",
    preco: 455000,
    precoAnterior: 498000,
    area: 140,
    quartos: 3,
    suites: 1,
    banheiros: 2,
    vagas: 2,
    lat: -26.7838,
    lng: -51.0245,
    fotos: [u("1570129477492-45c003edd2be"), ...interiores.slice(1, 5)],
    descricao:
      "Casa de alvenaria em terreno de 360 m², com pátio gramado, garagem coberta e espaço de churrasqueira. Rua calma, ótima para família com crianças.",
    caracteristicas: ["Pátio", "Churrasqueira", "Garagem coberta", "Averbada", "Aceita financiamento"],
    selo: "Oportunidade",
    financiavel: true,
    criadoEm: "2026-09-28",
  },
  {
    ref: "NC1051",
    titulo: "Sobrado moderno com piscina no Bello",
    finalidade: "venda",
    tipo: "Sobrado",
    bairro: "Bello",
    cidade: "Caçador",
    preco: 1290000,
    area: 238,
    quartos: 4,
    suites: 2,
    banheiros: 4,
    vagas: 3,
    lat: -26.7681,
    lng: -51.0062,
    fotos: [u("1600596542815-ffad4c1539a9"), u("1600607687939-ce8a6c25118c"), u("1600566753190-17f0baa2a6c3"), u("1600210492486-724fe5c67fb0")],
    descricao:
      "Sobrado de alto padrão com piscina aquecida, espaço gourmet integrado e acabamento em porcelanato. Esquadrias de alumínio, aquecimento a gás e energia solar.",
    caracteristicas: ["Piscina", "Espaço gourmet", "Energia solar", "Aquecimento a gás", "Closet", "Averbado"],
    selo: "Novo",
    financiavel: true,
    criadoEm: "2026-10-17",
  },
  {
    ref: "NC1012",
    titulo: "Apartamento 2 quartos semimobiliado no Berger",
    finalidade: "locacao",
    tipo: "Apartamento",
    bairro: "Berger",
    cidade: "Caçador",
    preco: 1850,
    condominio: 290,
    area: 68,
    quartos: 2,
    suites: 0,
    banheiros: 1,
    vagas: 1,
    lat: -26.7795,
    lng: -51.0181,
    fotos: [u("1493809842364-78817add7ffb"), ...interiores.slice(2, 5)],
    descricao:
      "Apartamento com cozinha planejada e armários nos quartos. Prédio com portão eletrônico e vaga coberta. Disponível para entrada imediata.",
    caracteristicas: ["Semimobiliado", "Cozinha planejada", "Portão eletrônico", "Vaga coberta"],
    financiavel: false,
    criadoEm: "2026-10-15",
  },
  {
    ref: "NC1009",
    titulo: "Casa 3 quartos para alugar no Reunidas",
    finalidade: "locacao",
    tipo: "Casa",
    bairro: "Reunidas",
    cidade: "Caçador",
    preco: 2400,
    area: 120,
    quartos: 3,
    suites: 1,
    banheiros: 2,
    vagas: 2,
    lat: -26.7905,
    lng: -51.0098,
    fotos: [u("1568605114967-8130f3a36994"), ...interiores.slice(0, 3)],
    descricao: "Casa com pátio cercado, aceita pet. Área de serviço coberta e churrasqueira.",
    caracteristicas: ["Aceita pet", "Pátio", "Churrasqueira", "Área de serviço"],
    selo: "Novo",
    financiavel: false,
    criadoEm: "2026-10-18",
  },
  {
    ref: "NC0987",
    titulo: "Sala comercial de esquina no Centro",
    finalidade: "locacao",
    tipo: "Sala comercial",
    bairro: "Centro",
    cidade: "Caçador",
    preco: 3200,
    condominio: 350,
    area: 85,
    quartos: 0,
    suites: 0,
    banheiros: 2,
    vagas: 1,
    lat: -26.7745,
    lng: -51.0152,
    fotos: [u("1497366216548-37526070297c"), u("1554995207-c18c203602cb")],
    descricao: "Sala de esquina com vitrine para a rua principal, dois banheiros e copa. Ideal para clínica, escritório ou loja.",
    caracteristicas: ["Esquina", "Vitrine", "Copa", "Ar-condicionado"],
    financiavel: false,
    criadoEm: "2026-08-30",
  },
  {
    ref: "NC1047",
    titulo: "Terreno plano de 450 m² no Santa Catarina",
    finalidade: "venda",
    tipo: "Terreno",
    bairro: "Santa Catarina",
    cidade: "Caçador",
    preco: 210000,
    area: 450,
    quartos: 0,
    suites: 0,
    banheiros: 0,
    vagas: 0,
    lat: -26.7612,
    lng: -51.0201,
    fotos: [u("1500382017468-9049fed747ef")],
    descricao: "Terreno plano, escriturado, com água e luz na rua. Loteamento consolidado e de fácil acesso.",
    caracteristicas: ["Plano", "Escriturado", "Água e luz"],
    financiavel: true,
    criadoEm: "2026-10-05",
  },
  {
    ref: "NC1033",
    titulo: "Casa com 2 dormitórios na Nossa Senhora Salete",
    finalidade: "venda",
    tipo: "Casa",
    bairro: "Nossa Senhora Salete",
    cidade: "Caçador",
    preco: 289000,
    area: 82,
    quartos: 2,
    suites: 0,
    banheiros: 1,
    vagas: 1,
    lat: -26.7968,
    lng: -51.0302,
    fotos: [u("1449844908441-8829872d2607"), ...interiores.slice(3, 6)],
    descricao: "Casa ideal para primeiro imóvel, aceita financiamento pelo Minha Casa Minha Vida. Pátio nos fundos e garagem.",
    caracteristicas: ["Aceita financiamento", "MCMV", "Pátio", "Garagem"],
    selo: "Oportunidade",
    financiavel: true,
    criadoEm: "2026-09-20",
  },
  {
    ref: "NC1055",
    titulo: "Apartamento novo com 2 suítes no Centro",
    finalidade: "venda",
    tipo: "Apartamento",
    bairro: "Centro",
    cidade: "Caçador",
    preco: 845000,
    condominio: 650,
    area: 128,
    quartos: 2,
    suites: 2,
    banheiros: 3,
    vagas: 2,
    lat: -26.7738,
    lng: -51.0109,
    fotos: [u("1600585154340-be6161a56a0c"), u("1600210492486-724fe5c67fb0"), ...interiores.slice(4, 6)],
    descricao: "Apartamento em edifício recém-entregue, com academia, espaço kids e duas vagas de garagem. Pronto para morar.",
    caracteristicas: ["Academia", "Espaço kids", "Elevador", "Sacada", "Churrasqueira"],
    selo: "Novo",
    financiavel: true,
    criadoEm: "2026-10-19",
  },
  {
    ref: "NC0995",
    titulo: "Barracão industrial de 600 m² no São Cristóvão",
    finalidade: "locacao",
    tipo: "Barracão",
    bairro: "São Cristóvão",
    cidade: "Caçador",
    preco: 9500,
    area: 600,
    quartos: 0,
    suites: 0,
    banheiros: 2,
    vagas: 6,
    lat: -26.8021,
    lng: -51.0005,
    fotos: [u("1586023492125-27b2c045efd7")],
    descricao: "Barracão com pé-direito de 8 m, portão para caminhão, escritório e energia trifásica.",
    caracteristicas: ["Trifásico", "Portão para caminhão", "Escritório", "Pé-direito alto"],
    financiavel: false,
    criadoEm: "2026-07-14",
  },
  {
    ref: "NC1021",
    titulo: "Casa com piscina e área verde no Bello",
    finalidade: "venda",
    tipo: "Casa",
    bairro: "Bello",
    cidade: "Caçador",
    preco: 980000,
    precoAnterior: 1050000,
    area: 210,
    quartos: 3,
    suites: 1,
    banheiros: 3,
    vagas: 2,
    lat: -26.7665,
    lng: -51.0098,
    fotos: [u("1613490493576-7fde63acd811"), u("1600047509807-ba8f99d2cdde"), ...interiores.slice(0, 2)],
    descricao: "Casa térrea com piscina, jardim e lareira. Terreno de 600 m² em rua arborizada.",
    caracteristicas: ["Piscina", "Lareira", "Jardim", "Churrasqueira", "Averbada"],
    financiavel: true,
    criadoEm: "2026-09-02",
  },
  {
    ref: "NC1003",
    titulo: "Apartamento 1 quarto mobiliado no Centro",
    finalidade: "locacao",
    tipo: "Apartamento",
    bairro: "Centro",
    cidade: "Caçador",
    preco: 1500,
    condominio: 220,
    area: 45,
    quartos: 1,
    suites: 0,
    banheiros: 1,
    vagas: 1,
    lat: -26.7761,
    lng: -51.0139,
    fotos: [u("1512917774080-9991f1c4c750"), ...interiores.slice(1, 3)],
    descricao: "Apartamento compacto e totalmente mobiliado. Água e gás inclusos no condomínio.",
    caracteristicas: ["Mobiliado", "Elevador", "Água inclusa"],
    financiavel: false,
    criadoEm: "2026-10-10",
  },
];

export function getImovel(ref: string) {
  return imoveis.find((i) => i.ref.toLowerCase() === ref.toLowerCase());
}

export function semelhantes(base: Imovel, n = 3) {
  return imoveis
    .filter((i) => i.ref !== base.ref && i.finalidade === base.finalidade)
    .sort((a, b) => {
      const score = (i: Imovel) => (i.tipo === base.tipo ? 0 : 1) + Math.abs(i.preco - base.preco) / base.preco;
      return score(a) - score(b);
    })
    .slice(0, n);
}

export interface Filtros {
  finalidade?: Finalidade;
  tipo?: string;
  bairro?: string;
  precoMin?: number;
  precoMax?: number;
  quartos?: number;
  vagas?: number;
  areaMin?: number;
  q?: string;
  ordem?: "recentes" | "menor" | "maior";
}

export function filtrar(lista: Imovel[], f: Filtros) {
  const q = f.q?.trim().toLowerCase();
  const out = lista.filter(
    (i) =>
      (!f.finalidade || i.finalidade === f.finalidade) &&
      (!f.tipo || i.tipo === f.tipo) &&
      (!f.bairro || i.bairro === f.bairro) &&
      (!f.precoMin || i.preco >= f.precoMin) &&
      (!f.precoMax || i.preco <= f.precoMax) &&
      (!f.quartos || i.quartos >= f.quartos) &&
      (!f.vagas || i.vagas >= f.vagas) &&
      (!f.areaMin || i.area >= f.areaMin) &&
      (!q || i.ref.toLowerCase() === q || `${i.titulo} ${i.bairro} ${i.caracteristicas.join(" ")}`.toLowerCase().includes(q)),
  );
  if (f.ordem === "menor") out.sort((a, b) => a.preco - b.preco);
  else if (f.ordem === "maior") out.sort((a, b) => b.preco - a.preco);
  else out.sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));
  return out;
}
