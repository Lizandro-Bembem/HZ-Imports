// EDITE AQUI: contatos, categorias, produtos, preços, benefícios e depoimentos.
// Textos entre [COLCHETES] são espaços reservados e aparecem assim no site até serem trocados.

export const loja = {
  // true = mostra os avisos de "exemplo". Troque para false quando os dados forem reais.
  demonstracao: true,
  instagram: 'https://www.instagram.com/hzimports__/',
  telefone: '[INSERIR TELEFONE DA LOJA]',
  email: '[INSERIR E-MAIL DA LOJA]',
  endereco: '[INSERIR ENDEREÇO DA LOJA]',
};

// A seção "Categorias" é um trevo: ela foi desenhada para exatamente quatro.
export const categorias = [
  { id: 'camisas', nome: 'Camisas', imagem: 'img/kit-camisetas.webp' },
  { id: 'calcas-jaquetas', nome: 'Calças e jaquetas', imagem: 'img/jaqueta-bomber.webp' },
  { id: 'relogios-joias', nome: 'Relógios e joias', imagem: 'img/relogio.webp' },
  { id: 'bones-perfumes', nome: 'Bonés e perfumes', imagem: 'img/bone-grafite.webp' },
];

const ROUPA = ['P', 'M', 'G', 'GG'];

// Produtos e preços FICTÍCIOS.
// precoAnterior, promocao, etiqueta, destaque e tamanhos são opcionais.
// A foto é img/<id>.webp; para usar outro arquivo, informe imagem: 'img/arquivo.webp'.
export const produtos = [
  { id: 'camiseta-preta', nome: 'Camiseta preta essencial', categoria: 'camisas', preco: 79.9, etiqueta: 'Destaque', destaque: true, tamanhos: ROUPA,
    descricao: 'Lisa, caimento reto. Vai com tudo.', detalhes: 'A peça que resolve o look do dia: gola careca, manga na medida e preto que combina com qualquer parte de baixo.' },
  { id: 'jaqueta-bomber', nome: 'Jaqueta bomber terracota', categoria: 'calcas-jaquetas', preco: 229.9, precoAnterior: 279.9, promocao: 'Oferta da semana', destaque: true, tamanhos: ROUPA,
    descricao: 'Leve, com zíper e punho canelado.', detalhes: 'Terceira peça para levantar o visual sem pesar. Fecha no zíper e tem bolsos laterais.' },
  { id: 'relogio', nome: 'Relógio clássico couro', categoria: 'relogios-joias', preco: 189.9, etiqueta: 'Novidade', destaque: true,
    descricao: 'Mostrador claro e pulseira marrom.', detalhes: 'Visor limpo, ponteiros finos e pulseira com fecho de fivela. Funciona no trabalho e no rolê.' },
  { id: 'bone-grafite', nome: 'Boné grafite lavado', categoria: 'bones-perfumes', preco: 69.9, etiqueta: 'Destaque', destaque: true,
    descricao: 'Aba curva e efeito estonado.', detalhes: 'Algodão com lavagem estonada e regulagem atrás. Tamanho único.' },
  { id: 'camiseta-branca', nome: 'Camiseta branca reta', categoria: 'camisas', preco: 79.9, tamanhos: ROUPA,
    descricao: 'Gola careca, tecido encorpado.', detalhes: 'Branca, limpa e com estrutura. Base certa para corrente, relógio e boné.' },
  { id: 'kit-camisetas', nome: 'Kit 3 camisetas lisas', categoria: 'camisas', preco: 199.9, precoAnterior: 239.7, promocao: 'Leve 3', tamanhos: ROUPA,
    descricao: 'Três cores básicas em um só kit.', detalhes: 'Kit com três camisetas lisas. As cores são combinadas no atendimento.' },
  { id: 'camisa-social', nome: 'Camisa social manga longa', categoria: 'camisas', preco: 149.9, tamanhos: ROUPA,
    descricao: 'Grafite, off-white ou vinho.', detalhes: 'Colarinho estruturado e botões no tom. Use fechada ou aberta sobre uma camiseta. A cor é combinada no atendimento.' },
  { id: 'camiseta-verde', nome: 'Camiseta verde-noite', categoria: 'camisas', preco: 84.9, etiqueta: 'Novidade', tamanhos: ROUPA,
    descricao: 'Verde profundo, quase preto.', detalhes: 'Para quem quer sair do preto sem sair do escuro. Gola careca e toque macio.' },
  { id: 'calca-jeans', nome: 'Calça jeans escura', categoria: 'calcas-jaquetas', preco: 169.9, tamanhos: ['38', '40', '42', '44'],
    descricao: 'Lavagem escura e corte reto.', detalhes: 'Jeans de cinco bolsos, cintura média e perna reta.' },
  { id: 'moletom', nome: 'Moletom branco com capuz', categoria: 'calcas-jaquetas', preco: 189.9, etiqueta: 'Novidade', tamanhos: ROUPA,
    descricao: 'Capuz, bolso canguru e cordão.', detalhes: 'Moletom confortável com capuz ajustável e punhos canelados.' },
  { id: 'pulseira', nome: 'Pulseira elos dourada', categoria: 'relogios-joias', preco: 99.9, precoAnterior: 129.9, promocao: 'Promoção',
    descricao: 'Elos largos com brilho na medida.', detalhes: 'Pulseira de elos com acabamento dourado. Combina com relógio no outro braço.' },
  { id: 'pingente', nome: 'Corrente com pingente', categoria: 'relogios-joias', preco: 119.9,
    descricao: 'Prateada, com pingente cravejado.', detalhes: 'Corrente fina prateada com pingente quadrado cravejado.' },
  { id: 'perfume', nome: 'Perfume âmbar 100 ml', categoria: 'bones-perfumes', preco: 249.9,
    descricao: 'Amadeirado, para a noite.', detalhes: 'Frasco de 100 ml. Notas quentes e amadeiradas para ocasiões marcantes.' },
  { id: 'bone-branco', nome: 'Boné trucker branco', categoria: 'bones-perfumes', preco: 64.9,
    descricao: 'Frente lisa e tela atrás.', detalhes: 'Modelo trucker com tela respirável e regulagem. Tamanho único.' },
  { id: 'carteira', nome: 'Carteira de couro', categoria: 'bones-perfumes', preco: 89.9,
    descricao: 'Compacta, cabe no bolso da frente.', detalhes: 'Carteira dobrável marrom com espaço para cartões e notas.' },
].map((p) => ({ imagem: `img/${p.id}.webp`, ...p }));

export const beneficios = [
  { titulo: 'Entrega para todo o Brasil', texto: 'Prazo e frete combinados no atendimento. [EDITAR CONDIÇÕES DE ENVIO]' },
  { titulo: 'Atendimento de verdade', texto: 'Tire dúvidas sobre tamanho e modelo antes de comprar. [EDITAR HORÁRIOS]' },
  { titulo: 'Pagamento do seu jeito', texto: '[INSERIR FORMAS DE PAGAMENTO E PARCELAMENTO]' },
];

// Depoimentos FICTÍCIOS. Troque por avaliações reais, com autorização de quem escreveu.
export const depoimentos = [
  { texto: 'Pedi a jaqueta numa segunda e já usei no fim de semana. Caimento perfeito.', autor: 'Cliente Exemplo A' },
  { texto: 'Me ajudaram a acertar o tamanho pela conversa. Chegou e serviu de primeira.', autor: 'Cliente Exemplo B' },
  { texto: 'Comprei o relógio para presente e acabei levando um boné para mim.', autor: 'Cliente Exemplo C' },
];
