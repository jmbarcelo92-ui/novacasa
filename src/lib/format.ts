export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export const brl2 = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
