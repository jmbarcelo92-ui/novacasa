// Dados da imobiliária. Os WhatsApps abaixo são PLACEHOLDERS do protótipo —
// troque pelos números reais antes de publicar.
export const site = {
  nome: "Nova Casa Imóveis",
  cidade: "Caçador - SC",
  creci: "CRECI 9722-J",
  endereco: "Rua Victor Batista Adami, 26, Sala 03, Centro, Caçador - SC",
  email: "contato@novacasa.net.br",
  telefone: "(49) 3202-4246",
  whatsapp: {
    venda: "5549900000001",
    locacao: "5549900000002",
  },
};

export function whatsappLink(numero: string, mensagem: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}
