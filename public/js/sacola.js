// Regras da sacola, sem tela. Cada item: { id, tamanho, qtd }.
export const MAXIMO = 99;
const mesmo = (a, b) => a.id === b.id && a.tamanho === b.tamanho;

export function mudarQtd(itens, alvo, delta) {
  const existe = itens.some((i) => mesmo(i, alvo));
  const base = existe ? itens : [...itens, { id: alvo.id, tamanho: alvo.tamanho, qtd: 0 }];
  return base
    .map((i) => (mesmo(i, alvo) ? { ...i, qtd: Math.min(MAXIMO, i.qtd + delta) } : i))
    .filter((i) => i.qtd > 0);
}

export const contar = (itens) => itens.reduce((n, i) => n + i.qtd, 0);

// Soma em centavos para não acumular erro de ponto flutuante.
export const subtotal = (itens, produtos) =>
  itens.reduce((s, i) => s + Math.round(produtos.find((p) => p.id === i.id).preco * 100) * i.qtd, 0) / 100;

// Descarta o que não existe mais no catálogo ou foi corrompido no navegador.
export function lerSalva(texto, produtos) {
  try {
    return JSON.parse(texto).filter((i) => {
      const p = produtos.find((x) => x.id === i?.id);
      const tamanhoOk = p?.tamanhos ? p.tamanhos.includes(i.tamanho) : i?.tamanho === '';
      return p && tamanhoOk && Number.isInteger(i.qtd) && i.qtd > 0 && i.qtd <= MAXIMO;
    });
  } catch {
    return [];
  }
}
