import { loja, categorias, produtos, beneficios, depoimentos } from './loja.js';
import { mudarQtd, contar, subtotal, lerSalva, MAXIMO } from './sacola.js';
import { validar } from './validacao.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reais = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const semAcento = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const produtoPorId = (id) => produtos.find((p) => p.id === id);
const CHAVE = 'hz-sacola';
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)');
const filtro = { categoria: '', busca: '', ordem: '' };

// ---------- Produtos ----------
const selos = (p) => (p.promocao ? `<span class="selo promo">${p.promocao}</span>` : '') + (p.etiqueta ? `<span class="selo">${p.etiqueta}</span>` : '');
const preco = (p) => `<p class="preco">${p.precoAnterior ? `<s><span class="oculto">De </span>${reais(p.precoAnterior)}</s><span class="oculto"> por </span>` : ''}<strong>${reais(p.preco)}</strong>${loja.demonstracao ? '<small>Preço de exemplo</small>' : ''}</p>`;
const foto = (p, extra = '') => `<span class="foto carregando"><img src="${p.imagem}" alt="${p.nome}" width="800" height="960" ${extra}></span>`;

const card = (p) => `
  <article class="card revela" data-id="${p.id}">
    <a class="card-foto" href="#produto/${p.id}" tabindex="-1" aria-hidden="true">${foto(p, 'loading="lazy"')}<span class="selos">${selos(p)}</span><span class="na-sacola"></span></a>
    <div class="card-corpo">
      <h3><a href="#produto/${p.id}">${p.nome}</a></h3>
      <p>${p.descricao}</p>
      ${preco(p)}
      <div class="compra"></div>
    </div>
  </article>`;

function atualizarBotoes() {
  $$('.card').forEach((c) => {
    const p = produtoPorId(c.dataset.id);
    const n = contar(sacola.filter((i) => i.id === p.id));
    $('.compra', c).innerHTML = `<button class="botao pequeno" data-acao="adicionar">Adicionar à sacola<span class="oculto">: ${p.nome}</span></button>`;
    $('.na-sacola', c).textContent = n ? `✓ ${n} na sacola` : '';
  });
}

// Os cards são criados uma vez e reaproveitados, para as fotos não piscarem a cada filtro.
const molde = document.createElement('template');
molde.innerHTML = produtos.map(card).join('');
const cartoes = new Map([...molde.content.children].map((c) => [c.dataset.id, c]));

// Quem fica desliza até o novo lugar, quem entra surge e quem sai se desfaz.
function trocarCards(novos) {
  const grade = $('#catalogo');
  const antigos = $$('.card:not(.saindo)', grade);
  const primeiraVez = !grade.children.length;
  const lugar = (c) => {
    const r = c.getBoundingClientRect(), g = grade.getBoundingClientRect();
    return { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height };
  };
  const antes = new Map(antigos.map((c) => [c, lugar(c)]));
  if (novos.length) grade.replaceChildren(...novos);
  else grade.innerHTML = '<div class="vazio"><h3>Nada encontrado por aqui</h3><p>Tente outra palavra ou veja a loja inteira.</p><button class="botao" data-acao="limpar">Ver todos os produtos</button></div>';
  if (primeiraVez) return;
  // Recolocar um card reinicia a animação de rolagem dele; daqui em diante só vale a troca.
  cartoes.forEach((c) => { c.classList.remove('revela'); c.getAnimations().forEach((a) => a.id === 'troca' && a.cancel()); });
  if (menosMovimento.matches) return;
  const opcoes = { id: 'troca', duration: 380, easing: 'cubic-bezier(.2, .8, .2, 1)' };
  novos.forEach((c) => {
    const a = antes.get(c), d = lugar(c);
    if (!a) c.animate({ opacity: [0, 1], scale: [0.94, 1] }, opcoes);
    else if (a.x !== d.x || a.y !== d.y) c.animate({ translate: [`${a.x - d.x}px ${a.y - d.y}px`, '0px 0px'] }, opcoes);
  });
  antigos.filter((c) => !novos.includes(c)).forEach((c) => {
    const { x, y, w, h } = antes.get(c);
    const copia = c.cloneNode(true);
    copia.classList.add('saindo');
    copia.inert = true;
    Object.assign(copia.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
    grade.append(copia);
    copia.animate({ opacity: [1, 0], scale: [1, 0.94] }, { duration: 180, fill: 'forwards' }).onfinish = () => copia.remove();
  });
}

function renderCatalogo() {
  const termos = semAcento(filtro.busca).split(/\s+/).filter(Boolean);
  const lista = produtos.filter((p) => {
    const texto = semAcento(`${p.nome} ${p.descricao} ${categorias.find((c) => c.id === p.categoria).nome}`);
    return (!filtro.categoria || p.categoria === filtro.categoria) && termos.every((t) => texto.includes(t));
  });
  if (filtro.ordem) lista.sort((a, b) => (filtro.ordem === 'menor' ? a.preco - b.preco : b.preco - a.preco));
  trocarCards(lista.map((p) => cartoes.get(p.id)));
  const total = lista.length === 1 ? '1 produto' : `${lista.length} produtos`;
  if ($('#total').textContent !== total) {
    $('#total').textContent = total;
    if (!menosMovimento.matches) $('#total').animate({ opacity: [0, 1], translate: ['0 8px', '0 0'] }, 300);
  }
  $$('#chips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.categoria === filtro.categoria));
  atualizarBotoes();
}

// ---------- Sacola ----------
let sacola = lerSalva(localStorage.getItem(CHAVE), produtos);

function salvar(nova) {
  sacola = nova;
  localStorage.setItem(CHAVE, JSON.stringify(sacola));
  atualizarSacola();
  atualizarBotoes();
}

function atualizarSacola() {
  const n = contar(sacola);
  const c = $('.contador');
  c.hidden = !n;
  c.textContent = n;
  $('.topo [data-abre="sacola"]').setAttribute('aria-label', `Abrir sacola, ${n} ${n === 1 ? 'item' : 'itens'}`);
  $('#sacola-corpo').innerHTML = n ? `
    <ul>${sacola.map((i, k) => {
      const p = produtoPorId(i.id);
      return `<li data-indice="${k}"><img src="${p.imagem}" alt="" width="84" height="100">
        <div><strong>${p.nome}</strong>${i.tamanho ? `<span>Tamanho ${i.tamanho}</span>` : ''}<span>${reais(p.preco)}</span>
          <div class="qtd"><button data-delta="-1" aria-label="Diminuir ${p.nome}">−</button><output aria-label="Quantidade">${i.qtd}</output><button data-delta="1" aria-label="Aumentar ${p.nome}" ${i.qtd >= MAXIMO ? 'disabled' : ''}>+</button>
          <button class="texto" data-delta="${-MAXIMO}" aria-label="Remover ${p.nome}">Remover</button></div>
        </div></li>`;
    }).join('')}</ul>
    <div class="fecho"><p class="subtotal"><span>Subtotal</span><strong>${reais(subtotal(sacola, produtos))}</strong></p>
      <p class="miudo">Frete não incluído.${loja.demonstracao ? ' Preços de exemplo.' : ''}</p>
      <button class="botao" data-acao="finalizar">Continuar</button></div>`
    : `<div class="vazio"><h3>Ainda está vazia</h3><p>Escolha uma peça e ela aparece aqui.</p><a class="botao" href="#produtos" data-fecha>Ver produtos</a></div>`;
}

function mostrarFinalizacao() {
  const n = contar(sacola);
  $('#sacola-corpo').innerHTML = `<div class="final"><h3 tabindex="-1">Finalização demonstrativa</h3>
    <p class="subtotal"><span>${n} ${n === 1 ? 'item' : 'itens'}</span><strong>${reais(subtotal(sacola, produtos))}</strong></p>
    <p>O pagamento ainda não está conectado. Nenhum pedido foi registrado e nada será cobrado.</p>
    <p>Para comprar de verdade, fale com a loja pelo Instagram.</p>
    <a class="botao" href="${loja.instagram}" target="_blank" rel="noopener">Falar no Instagram</a>
    <button class="botao claro-vazado" data-acao="voltar-sacola">Voltar à sacola</button></div>`;
  $('#sacola-corpo h3').focus();
}

let relogioToast;
function adicionar(p, tamanho = '') {
  salvar(mudarQtd(sacola, { id: p.id, tamanho }, 1));
  const c = $('.contador');
  c.classList.remove('pula');
  void c.offsetWidth; // reinicia a animação
  c.classList.add('pula');
  $('#toast').innerHTML = `<span>${p.nome}${tamanho ? ` (${tamanho})` : ''} na sacola</span><button data-abre="sacola">Ver sacola</button>`;
  $('#toast').classList.add('aberto');
  clearTimeout(relogioToast);
  relogioToast = setTimeout(() => $('#toast').classList.remove('aberto'), 5000);
}

// Troca o botão do card por "Adicionado" por um instante.
function confirmar(area) {
  const b = $('button', area);
  const antes = b.innerHTML;
  b.textContent = 'Adicionado ✓';
  b.classList.add('feito');
  b.focus();
  setTimeout(() => { if (b.isConnected) { b.innerHTML = antes; b.classList.remove('feito'); } }, 1600);
}

// ---------- Janelas ----------
function abrir(id) {
  $$('dialog[open]').forEach((d) => d.id !== id && d.close());
  if (id === 'sacola') { atualizarSacola(); $('#toast').classList.remove('aberto'); }
  if (id === 'conta') irParaTela('entrar');
  if (!$(`#${id}`).open) $(`#${id}`).showModal();
}

// O endereço #produto/id abre os detalhes, então cada produto tem link próprio.
function sincronizarProduto() {
  const p = produtoPorId(location.hash.match(/^#produto\/(.+)$/)?.[1]);
  if (!p) return $('#produto').close();
  $('#produto').innerHTML = `<button class="icone fechar" data-fecha aria-label="Fechar detalhes"><svg><use href="#i-fechar"/></svg></button>
    ${foto(p)}<form class="detalhe" data-id="${p.id}"><div class="selos">${selos(p)}</div><h2 id="t-produto">${p.nome}</h2>${preco(p)}<p>${p.detalhes}</p>
    ${p.tamanhos ? `<fieldset><legend>Tamanho</legend><div class="tamanhos">${p.tamanhos.map((t) => `<label><input type="radio" name="tamanho" value="${t}" required><span>${t}</span></label>`).join('')}</div></fieldset>` : ''}
    <button class="botao">Adicionar à sacola</button></form>`;
  abrir('produto');
}
$('#produto').addEventListener('close', () => {
  if (location.hash.startsWith('#produto/')) history.replaceState(null, '', location.pathname);
});
$('#produto').addEventListener('submit', (e) => {
  e.preventDefault();
  $('#produto').close();
  adicionar(produtoPorId(e.target.dataset.id), new FormData(e.target).get('tamanho') ?? '');
});
addEventListener('hashchange', sincronizarProduto);

// ---------- Conta (demonstrativa) ----------
function limparErro(input) {
  input.removeAttribute('aria-invalid');
  input.removeAttribute('aria-describedby');
  $(`#erro-${input.form.dataset.tela}-${input.name}`)?.remove();
}

function conferir(input) {
  limparErro(input);
  const msg = validar(input.name, input.value);
  if (!msg) return true;
  const id = `erro-${input.form.dataset.tela}-${input.name}`;
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', id);
  input.closest('label').insertAdjacentHTML('afterend', `<p class="erro" id="${id}">${msg}</p>`);
  return false;
}

function irParaTela(nome) {
  $$('#conta form').forEach((f) => { f.hidden = f.dataset.tela !== nome; });
  $$('#conta [aria-invalid]').forEach(limparErro);
  $('#conta .retorno').textContent = '';
}

$('#conta').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  $('#conta .retorno').textContent = '';
  const errados = $$('input:not([type=radio], :disabled)', f).filter((i) => !conferir(i));
  if (errados.length) return errados[0].focus();
  $('#conta .retorno').textContent = {
    entrar: 'Dados no formato certo. Como é uma demonstração, nenhum login foi feito.',
    criar: 'Cadastro preenchido corretamente. Como é uma demonstração, nenhuma conta foi criada.',
    recuperar: 'Contato no formato certo. Como é uma demonstração, nenhuma mensagem foi enviada.',
  }[f.dataset.tela];
  $$('[type=password]', f).forEach((i) => { i.value = ''; });
});
$('#conta').addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) conferir(e.target); });
$('#conta').addEventListener('change', (e) => {
  if (e.target.name !== 'canal') return;
  irParaTela('recuperar');
  $$('[data-canal]').forEach((l) => { l.hidden = $('input', l).disabled = l.dataset.canal !== e.target.value; });
});

// ---------- Cliques ----------
const acoes = {
  buscar() {
    $('#produtos').scrollIntoView();
    $('#busca').focus({ preventScroll: true });
  },
  limpar() {
    Object.assign(filtro, { categoria: '', busca: '' });
    $('#busca').value = '';
    renderCatalogo();
    $('#busca').focus();
  },
  adicionar(botao) {
    const area = botao.closest('.compra');
    const p = produtoPorId(botao.closest('.card').dataset.id);
    if (!p.tamanhos) {
      adicionar(p);
      return confirmar(area);
    }
    area.innerHTML = `<p class="rotulo">Escolha o tamanho</p><div class="tamanhos">${p.tamanhos.map((t) => `<button data-tamanho="${t}" aria-label="Tamanho ${t}">${t}</button>`).join('')}</div>`;
    $('button', area).focus();
  },
  finalizar: mostrarFinalizacao,
  'voltar-sacola': atualizarSacola,
};

document.addEventListener('click', (e) => {
  if (e.target.matches('dialog')) { // fundo escuro conta como o próprio dialog; a margem interna também
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    return;
  }
  const el = e.target.closest('button, a');
  if (!el) return;
  const d = el.dataset;
  if ('fecha' in d || el.matches('#menu a')) el.closest('dialog').close();
  if (d.abre) abrir(d.abre);
  else if (d.acao) acoes[d.acao](el);
  else if (d.telaIr) { irParaTela(d.telaIr); $('#conta form:not([hidden]) input').focus(); }
  else if ('categoria' in d) {
    filtro.categoria = d.categoria;
    if (el.matches('#trevo a')) filtro.busca = $('#busca').value = '';
    renderCatalogo();
  } else if (d.tamanho) {
    const area = el.closest('.compra');
    adicionar(produtoPorId(el.closest('.card').dataset.id), d.tamanho);
    confirmar(area);
  } else if (d.delta) {
    const k = el.closest('li').dataset.indice;
    salvar(mudarQtd(sacola, sacola[k], +d.delta));
    // A lista foi redesenhada: devolve o foco ao mesmo botão, ou ao fechar se o item saiu.
    ($(`#sacola li[data-indice="${k}"] [data-delta="${d.delta}"]:not(:disabled)`) ?? $('#sacola .fechar')).focus();
  }
});
$('#busca').addEventListener('input', (e) => { filtro.busca = e.target.value; renderCatalogo(); });
$('#ordem').addEventListener('change', (e) => { filtro.ordem = e.target.value; renderCatalogo(); });

// load e error não borbulham: escuta na fase de captura.
document.addEventListener('load', (e) => e.target.parentElement?.classList.remove('carregando'), true);
document.addEventListener('error', (e) => {
  if (!e.target.matches?.('img') || e.target.src.endsWith('logo-marca.svg')) return;
  e.target.src = 'img/logo-marca.svg';
  e.target.classList.add('sem-foto');
}, true);

const aoRolar = () => $('.topo').classList.toggle('flutua', scrollY > 40);
addEventListener('scroll', aoRolar, { passive: true });

// ---------- Movimento ----------
// A camisa e o letreiro acompanham o cursor de leve (o CSS usa --mx, de -1 a 1).
$('.hero').addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') $('.cena').style.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(3));
});
$('.hero').addEventListener('pointerleave', () => $('.cena').style.removeProperty('--mx'));

// Separa o título em palavras, para entrarem uma a uma.
function separarPalavras(titulo) {
  const textos = [];
  const passeio = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
  while (passeio.nextNode()) textos.push(passeio.currentNode);
  let n = 0;
  textos.forEach((t) => t.replaceWith(...t.data.split(/(\s+)/).filter(Boolean).map((parte) => {
    if (!parte.trim()) return parte;
    const s = Object.assign(document.createElement('span'), { className: 'palavra', textContent: parte });
    s.style.setProperty('--p', n++);
    return s;
  })));
  titulo.style.setProperty('--total', n);
}

function ligarRevelacao() {
  const titulos = $$('main h2');
  titulos.forEach(separarPalavras);
  // Entra quando 10% aparece; só "desvê" quando sai de todo, para repetir a animação na volta sem piscar.
  const olheiro = new IntersectionObserver((entradas) => {
    entradas.filter((e) => !e.isIntersecting).forEach(({ target }) => target.classList.remove('visto'));
    entradas.filter((e) => e.intersectionRatio >= 0.1 && !e.target.classList.contains('visto')).forEach(({ target }, i) => {
      target.style.setProperty('--i', Math.min(i, 6)); // os que aparecem juntos entram em sequência
      target.classList.add('visto');
    });
  }, { rootMargin: '0px 0px -8%', threshold: [0, 0.1] });
  [...titulos, ...$$('.revela')].forEach((el) => olheiro.observe(el));
  document.documentElement.classList.add('anima'); // só esconde o que ainda não apareceu se chegou até aqui
}

// ---------- Início ----------
$('#destaques').innerHTML = produtos.filter((p) => p.destaque).map(card).join('');
$('#trevo').innerHTML = categorias.map((c) => `<a href="#produtos" data-categoria="${c.id}"><img src="${c.imagem}" alt="" width="800" height="960" loading="lazy"><span>${c.nome}</span></a>`).join('');
$('#chips').innerHTML = [{ id: '', nome: 'Todos' }, ...categorias].map((c) => `<button class="revela" data-categoria="${c.id}">${c.nome}</button>`).join('');
$('#beneficios').innerHTML = beneficios.map((b) => `<div class="revela"><dt>${b.titulo}</dt><dd>${b.texto}</dd></div>`).join('');
$('#depoimentos').innerHTML = depoimentos.map((d) => `<figure class="revela"><blockquote>${d.texto}</blockquote><figcaption>${d.autor}${loja.demonstracao ? '<small>Fictício</small>' : ''}</figcaption></figure>`).join('');
$$('[data-instagram]').forEach((a) => Object.assign(a, { href: loja.instagram, target: '_blank', rel: 'noopener' }));
$$('[data-campo]').forEach((el) => {
  const tipo = el.dataset.campo;
  const valor = loja[tipo];
  // Só vira link quando o espaço reservado é trocado por um contato de verdade.
  const href = !valor.startsWith('[') && { telefone: `tel:${valor.replace(/[^\d+]/g, '')}`, email: `mailto:${valor}` }[tipo];
  el.innerHTML = href ? `<a href="${href}">${valor}</a>` : valor;
});
if (!loja.demonstracao) $$('[data-demo]').forEach((el) => el.remove());
$('#ano').textContent = new Date().getFullYear();
const copiaFaixa = $('#faixa ul').cloneNode(true); // a segunda cópia emenda na primeira e fecha o ciclo
copiaFaixa.setAttribute('aria-hidden', 'true');
$('#faixa').append(copiaFaixa);
renderCatalogo();
ligarRevelacao();
atualizarSacola();
aoRolar();
sincronizarProduto();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js'); // app instalável e abre sem internet
