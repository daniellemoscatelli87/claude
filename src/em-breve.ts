import './em-breve.css';
import { insert, sugerirEmail, EMAIL_RE } from './compartilhado/menu';
import { textosSurgem } from './compartilhado/textos-surgem';
import { ligarLuzDoCursor } from '../apps/site/src/components/ui/ligar-luz-do-cursor';
import { ligarCarrosselDeDepoimentos } from '../apps/site/src/components/ui/ligar-carrossel-de-depoimentos';

textosSurgem({
  titulos: 'main h1, main h2',
  cards: ['#artigos .grid > *'],
  blocos: ['.coluna-inicio > *', '.ih-movel > *', '#depoimentos > div > *', '.ih-logos'],
});

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/* ---------- Notificar lançamento ----------
   CampoComBotao do DS em HTML puro (29/11/2026): o script só troca data-estado do botão ("ocioso" | "enviando" |
   "sucesso" | "erro"), o texto do rótulo, aria-invalid do campo e a mensagem embaixo da cápsula; o desenho de cada
   estado vem das classes .ds-campo-com-botao do DS. */
const notifyForm = $<HTMLFormElement>('notify-form');
const notifyEmail = $<HTMLInputElement>('notify-email');
const notifyBtn = $<HTMLButtonElement>('notify-btn');
const notifyLabel = $('notify-btn-label');
const notifyMsg = $('notify-msg');

const NOTIFY_SUCCESS_MS = 4000;
type EstadoDoAviso = 'ocioso' | 'enviando' | 'sucesso' | 'erro';
const NOTIFY_LABELS: Record<EstadoDoAviso, string> = { ocioso: 'Notificar lançamento', enviando: 'Enviando…', sucesso: 'Obrigado! Até breve!', erro: 'Notificar lançamento' };
// Ícone de erro da mensagem (CircleX, da biblioteca de ícones do DS)
const SVG_ERRO = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>';

function setNotifyState(state: EstadoDoAviso) {
  notifyBtn.dataset.estado = state;
  notifyLabel.textContent = NOTIFY_LABELS[state];
  // enviando e obrigado: o campo fica só de leitura (como no CampoComBotao do DS)
  notifyEmail.readOnly = state === 'enviando' || state === 'sucesso';
}
function mostrarErro(texto: string, campoInvalido: boolean) {
  const p = document.createElement('p');
  p.className = 'ds-campo-com-botao__mensagem ds-campo-com-botao__mensagem--erro';
  p.innerHTML = SVG_ERRO;
  p.append(texto);
  notifyMsg.replaceChildren(p);
  if (campoInvalido) notifyEmail.setAttribute('aria-invalid', 'true');
}
function limparErro() {
  notifyMsg.replaceChildren();
  notifyEmail.removeAttribute('aria-invalid');
}

notifyForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const estado = notifyBtn.dataset.estado;
  if (estado === 'enviando' || estado === 'sucesso') return;
  const email = notifyEmail.value.trim();
  if (!EMAIL_RE.test(email)) {
    mostrarErro('Informe um e-mail válido.', true);
    notifyEmail.focus();
    return;
  }
  limparErro();
  setNotifyState('enviando');
  try {
    await insert('notificacoes_lancamento', { email });
    notifyForm.reset();
    setNotifyState('sucesso');
    (window as any).dmEvento?.('cadastro_lancamento', { origem: 'pagina_inicial' });
    setTimeout(() => setNotifyState('ocioso'), NOTIFY_SUCCESS_MS);
  } catch (err) {
    console.error(err);
    setNotifyState('erro');
    mostrarErro('Não foi possível enviar. Tente novamente.', false);
  }
});

notifyEmail.addEventListener('input', () => {
  if (notifyMsg.childElementCount) limparErro();
  if (notifyBtn.dataset.estado === 'erro') setNotifyState('ocioso');
});

sugerirEmail(notifyEmail, true);

/* ---------- Celular e tablet: mesma navegação do Seja Parceiro — o hero fica fixo atrás do menu; a folha branca sobe por
   cima, prende logo abaixo do menu (tampa arredondada parada) e o conteúdo rola por baixo dela. O campo de e-mail e as
   redes sociais descem do hero para o começo da folha (e voltam ao hero no computador). ---------- */
(() => {
  const h = document.getElementById('site-header');
  const hero = document.querySelector<HTMLElement>('.ih-hero');
  const folha = document.querySelector<HTMLElement>('.ih-folha');
  const movel = document.getElementById('ih-movel');
  // descem para a folha no celular: a tag "Em breve", o 3º parágrafo (que convida a deixar o e-mail), o campo de e-mail e as redes sociais
  const itens = ['.ih-tag', '.ih-p3', '.ih-form', '.ih-redes'].map((s) => document.querySelector<HTMLElement>(s));
  if (!h || !hero || !folha || !movel || itens.some((i) => !i)) return;
  const pequeno = window.matchMedia('(max-width: 1023px)');
  // lugares originais no hero, para devolver no computador
  const marcas = itens.map((i) => { const m = document.createComment('ih'); i!.before(m); return m; });
  const posicionar = () => {
    if (pequeno.matches) movel.append(...(itens as HTMLElement[]));
    else itens.forEach((i, n) => marcas[n].after(i!));
  };
  posicionar();
  pequeno.addEventListener('change', posicionar);

  const espaco = document.createElement('div');
  espaco.className = 'ih-hero-espaco';
  espaco.setAttribute('aria-hidden', 'true');
  hero.after(espaco);
  const tampa = document.createElement('div');
  tampa.className = 'ih-tampa';
  tampa.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tampa);
  const raiz = document.documentElement;
  let agendado = false;
  const f = () => {
    agendado = false;
    if (!pequeno.matches) { raiz.style.removeProperty('--ih-tampa'); espaco.style.height = ''; return; }
    // o hero é fixo a partir do topo da tela; o espaço começa abaixo do cabeçalho, então desconta essa diferença
    espaco.style.height = `${Math.max(0, hero.offsetHeight - (espaco.getBoundingClientRect().top + window.scrollY))}px`;
    const topo = Math.max(folha.getBoundingClientRect().top, h.offsetHeight);
    raiz.style.setProperty('--ih-tampa', `${Math.round(topo)}px`);
  };
  f();
  window.addEventListener('scroll', () => { if (!agendado) { agendado = true; requestAnimationFrame(f); } }, { passive: true });
  window.addEventListener('resize', f);
  if ('ResizeObserver' in window) new ResizeObserver(f).observe(hero);
  // recalcula também quando a página termina de carregar, ao voltar/chegar pelo histórico do Safari e quando o tamanho de
  // algo muda (fontes e imagens que chegam depois mudam a posição da folha)
  window.addEventListener('load', f);
  window.addEventListener('pageshow', f);
  requestAnimationFrame(() => requestAnimationFrame(f));
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => f()); ro.observe(document.body); }
})();

/* ---------- Clientes atendidos: os logos rolam sozinhos e a pessoa pode navegar (arrastar/deslizar ou setas) ----------
   A lista é duplicada para a rolagem ser contínua; ao tocar, arrastar, passar o mouse ou usar as setas, a rolagem
   automática pausa e volta alguns segundos depois. Sem rolagem automática para quem prefere menos movimento. */
(() => {
  const caixa = document.querySelector<HTMLElement>('.ih-logos');
  const trilha = caixa?.querySelector<HTMLElement>('.client-marquee-track');
  const grupo = trilha?.firstElementChild as HTMLElement | null;
  if (!caixa || !trilha || !grupo) return;
  const copia = grupo.cloneNode(true) as HTMLElement;
  copia.setAttribute('aria-hidden', 'true');
  copia.querySelectorAll('img').forEach((i) => { i.alt = ''; });
  trilha.appendChild(copia);
  const volta = () => copia.offsetLeft - grupo.offsetLeft; // largura de uma lista + espaço entre elas
  let pos = 0;
  let pausadoAte = 0;
  let mouseSobre = false;
  const ajustar = () => {
    const v = volta();
    if (v <= 0) return;
    if (caixa.scrollLeft >= v) caixa.scrollLeft -= v;
    else if (caixa.scrollLeft <= 0) caixa.scrollLeft += v;
    pos = caixa.scrollLeft;
  };
  const pausar = (ms = 4000) => { pausadoAte = performance.now() + ms; };
  caixa.addEventListener('pointerdown', () => pausar(6000));
  caixa.addEventListener('touchstart', () => pausar(6000), { passive: true });
  caixa.addEventListener('wheel', () => pausar(), { passive: true });
  caixa.addEventListener('mouseenter', () => { mouseSobre = true; });
  caixa.addEventListener('mouseleave', () => { mouseSobre = false; });
  let rolando = 0;
  caixa.addEventListener('scroll', () => { clearTimeout(rolando); rolando = window.setTimeout(ajustar, 120); }, { passive: true });
  document.querySelectorAll<HTMLButtonElement>('[data-logos]').forEach((b) => b.addEventListener('click', () => {
    pausar(5000);
    ajustar();
    caixa.scrollBy({ left: Number(b.dataset.logos) * Math.max(200, caixa.clientWidth * 0.6), behavior: 'smooth' });
  }));
  // começa um pouco adiante, para haver logos dos dois lados ao voltar
  requestAnimationFrame(() => { caixa.scrollLeft = 1; pos = 1; });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let visivel = false;
  new IntersectionObserver(([en]) => { visivel = en.isIntersecting; }).observe(caixa);
  let ultimo = performance.now();
  const passo = (t: number) => {
    const dt = Math.min(64, t - ultimo);
    ultimo = t;
    if (visivel && !mouseSobre && t > pausadoAte) {
      pos += dt * 0.04; // 40 px por segundo
      const v = volta();
      if (v > 0 && pos >= v) pos -= v;
      caixa.scrollLeft = pos;
    } else {
      pos = caixa.scrollLeft;
    }
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
})();

// Depoimentos: a luz que segue o cursor do card com luz do DS (CardDeDepoimento com .ds-com-luz; só com mouse e sem
// "menos movimento"), a mesma dos cards do "Escopo de atuação" do Projeto Piloto.
ligarLuzDoCursor(document.getElementById('testimonials-track') ?? document);

// Depoimentos: as setas do carrossel de depoimentos do DS (andam um card; desabilitadas no começo e no fim).
ligarCarrosselDeDepoimentos(document.getElementById('depoimentos') ?? document);
