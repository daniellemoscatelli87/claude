// Componentes compartilhados das páginas do site (início, Projeto Piloto e Rede de Parceiros):
// cabeçalho (logo que vira ícone ao rolar, menu sanduíche), gaveta de contato e o aviso "Tem um projeto?".
// O HTML vem de src/compartilhado/partes.ts, inserido na hora do build (vite.config.ts);
// o CSS (src/compartilhado/menu.css) é importado pelo CSS de cada página.

import 'virtual:cores-ds.css'; // cores do DS Dani Moscatelli em todas as páginas que usam estas partes (D-064)
import 'virtual:pecas-ds.css'; // peças do DS em CSS puro (redes sociais, pílulas, depoimento, botão do WhatsApp), 28/11/2026
import './alerta.css'; // o Alert do DS (tom de erro) da gaveta e dos formulários: título + descrição

const SUPABASE_URL = 'https://lipfvnerohkaajegqvwr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_vOvysMZ0LE2qpKIzLlcM6A_tckkDIej';
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function insert(table: string, row: Record<string, unknown>) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error(await res.text());
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/* Trava o foco do teclado dentro de um painel aberto (menu do celular, gaveta de contato):
   Tab no último item volta ao primeiro e Shift+Tab no primeiro vai ao último. */
const FOCAVEIS = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function travarFoco(painel: HTMLElement, aberto: () => boolean) {
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !aberto()) return;
    const itens = [...painel.querySelectorAll<HTMLElement>(FOCAVEIS)].filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (!itens.length) return;
    const primeiro = itens[0], ultimo = itens[itens.length - 1];
    const atual = document.activeElement as HTMLElement | null;
    if (!atual || !painel.contains(atual)) { e.preventDefault(); (e.shiftKey ? ultimo : primeiro).focus(); return; }
    if (e.shiftKey && atual === primeiro) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && atual === ultimo) { e.preventDefault(); primeiro.focus(); }
  });
}

/* ---------- Cabeçalho: ganha fundo ao rolar; a altura fica em --altura-cabecalho ---------- */
(() => {
  const h = document.getElementById('site-header');
  if (!h) return;
  // Esconde ao rolar para baixo e volta ao rolar para cima (fica sempre visível no topo
  // e enquanto o menu do celular estiver aberto).
  let ultimoY = window.scrollY;
  // Ao usar um link de âncora (ex.: "Saiba mais"), o cabeçalho fica visível para a seção parar logo abaixo dele.
  let ancoraAte = 0;
  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest('a[href^="#"]');
    if (link) { ancoraAte = Date.now() + 1500; h.classList.remove('is-hidden'); }
  });
  let agendado = false;
  const f = () => {
    agendado = false;
    const y = window.scrollY;
    h.classList.toggle('is-scrolled', y > 8);
    const menuAberto = document.getElementById('menu-botao')?.getAttribute('aria-expanded') === 'true';
    const delta = y - ultimoY;
    if (y < h.offsetHeight || menuAberto || Date.now() < ancoraAte) h.classList.remove('is-hidden');
    else if (delta > 6) h.classList.add('is-hidden');
    else if (delta < -6) h.classList.remove('is-hidden');
    if (Math.abs(delta) > 6) ultimoY = y;
  };
  f();
  window.addEventListener('scroll', () => { if (!agendado) { agendado = true; requestAnimationFrame(f); } }, { passive: true });
  // Navegar pelo teclado até o cabeçalho sempre o mostra.
  h.addEventListener('focusin', () => h.classList.remove('is-hidden'));
  const medir = () => document.documentElement.style.setProperty('--altura-cabecalho', `${h.offsetHeight}px`);
  medir();
  window.addEventListener('resize', medir);
  if ('ResizeObserver' in window) new ResizeObserver(medir).observe(h);
})();

/* ---------- Celular e tablet: alça "Saiba mais" na borda de cima da folha branca ----------
   Nas páginas com o topo parado atrás do menu (Home, Projeto Piloto, Seja Parceiro), a folha sobe por cima da foto com a
   rolagem nativa do celular, sem encaixe nem movimento automático (no Safari do iPhone eles brigavam com a inércia da
   rolagem: a folha voltava para baixo e a tela parecia travada). */
(() => {
  // Páginas com o hero do DS (.ds-hero-com-aba): a aba e os dois estados do cartão vêm do DS (ligarHeroComAba).
  if (document.querySelector('.ds-hero-com-aba')) return;
  const folha = document.querySelector<HTMLElement>('.ih-folha, .rx-folha, .divisao-hero');
  if (!folha) return;
  const raiz = document.documentElement;
  const h = document.getElementById('site-header');
  // Alça "Saiba mais" presa à borda de cima da folha, enquanto ela ainda não subiu (como a alça do computador)
  const alca = document.createElement('a');
  alca.className = 'alca-movel';
  alca.href = '#';
  alca.innerHTML = 'Saiba mais<span class="alca-movel-seta" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16"/><path d="m18 14-6 6-6-6"/></svg></span>';
  alca.addEventListener('click', (e) => {
    e.preventDefault();
    const alvo = folha.getBoundingClientRect().top + window.scrollY - (h?.offsetHeight ?? 0);
    window.scrollTo({ top: alvo, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  document.body.appendChild(alca);
  const posAlca = () => {
    const topo = folha.getBoundingClientRect().top;
    raiz.style.setProperty('--alca-topo', `${Math.round(topo)}px`);
    const tampa = document.querySelector<HTMLElement>('.ih-tampa, .rp-tampa, .pp-tampa');
    if (tampa) alca.style.background = getComputedStyle(tampa).backgroundColor;
    alca.classList.toggle('oculta', window.scrollY > 8);
  };
  window.addEventListener('scroll', () => requestAnimationFrame(posAlca), { passive: true });
  window.addEventListener('resize', posAlca);
  window.addEventListener('load', posAlca);
  window.addEventListener('pageshow', posAlca);
  // Safari do iPhone: ao chegar de outra página, às vezes ele não desenha a foto, a faixa e os botões fixos na parte de baixo
  // da tela (fica uma faixa branca até a pessoa rolar). Uma rolagem mínima e invisível, de 1px e de volta, faz o Safari
  // redesenhar a tela como acontece quando a pessoa rola.
  const redesenhar = () => {
    if (!matchMedia('(max-width: 1023px)').matches || window.scrollY > 0) return;
    window.scrollTo(0, 1);
    requestAnimationFrame(() => { if (window.scrollY <= 1) window.scrollTo(0, 0); });
  };
  window.addEventListener('pageshow', () => { setTimeout(redesenhar, 60); setTimeout(redesenhar, 400); });
  if ('ResizeObserver' in window) new ResizeObserver(() => posAlca()).observe(document.body);
  requestAnimationFrame(posAlca);
  requestAnimationFrame(() => requestAnimationFrame(posAlca)); // o espaço do topo de cada página é medido pelo script da própria página, logo depois
})();

/* ---------- Aviso "Tem um projeto?" (todas as páginas com o botão do WhatsApp) ---------- */
// Quanto tempo depois da última rolagem o aviso volta (o mesmo na prévia em React, PecasDoSite).
const AVISO_VOLTA_DEPOIS_DE_PARAR_MS = 600;
// O AvisoDoWhatsApp do DS em HTML puro (src/compartilhado/partes.ts), à esquerda do botão do WhatsApp. O balão todo abre
// a conversa (é um link); o X fecha. Fechado (no X, no clique do aviso, no botão do WhatsApp ou no Contato), não volta
// na mesma sessão. Na primeira visita, só aparece depois que a pessoa responde ao aviso de cookies (public/analytics.js),
// para a faixa de cookies não ficar por cima dele (decisão da dona do produto, 30/11/2026).
(() => {
  const aviso = document.querySelector<HTMLElement>('.ds-aviso-whatsapp');
  if (!aviso) return;
  const CHAVE = 'cta-contato-fechado';
  let fechado = false;
  try { fechado = sessionStorage.getItem(CHAVE) === '1'; } catch { /* sem armazenamento */ }
  if (fechado) { aviso.hidden = true; return; }
  let respondeuCookies = true;
  try { respondeuCookies = localStorage.getItem('dm-cookies') !== null; } catch { respondeuCookies = false; }
  if (!respondeuCookies) {
    aviso.hidden = true;
    // Ao reaparecer, a animação de entrada do DS roda de novo (o elemento sai de display: none)
    document.addEventListener('dm-cookies-respondido', () => {
      let jaFechou = false;
      try { jaFechou = sessionStorage.getItem(CHAVE) === '1'; } catch { /* sem armazenamento */ }
      if (!jaFechou) aviso.hidden = false;
    }, { once: true });
  }
  const whats = document.querySelector<HTMLAnchorElement>('a.ds-botao-whatsapp');
  const esconder = () => { aviso.hidden = true; try { sessionStorage.setItem(CHAVE, '1'); } catch { /* sem armazenamento */ } };
  const fechar = aviso.querySelector<HTMLButtonElement>('.ds-aviso-whatsapp__fechar');
  fechar?.addEventListener('click', () => {
    // Pelo teclado, o foco não se perde: vai para o botão do WhatsApp, logo ao lado
    const tinhaFoco = document.activeElement === fechar;
    esconder();
    if (tinhaFoco) whats?.focus();
  });
  aviso.querySelector('.ds-aviso-whatsapp__acao')?.addEventListener('click', () => { (window as any).dmEvento?.('clique_aviso_whatsapp'); esconder(); });
  whats?.addEventListener('click', esconder);
  document.querySelectorAll('[data-open-contact]').forEach((b) => b.addEventListener('click', esconder));
  // Enquanto a página rola, o aviso some (menu.css: html[data-aviso-rolando]); volta quando a rolagem para.
  const raiz = document.documentElement;
  let parou = 0;
  window.addEventListener('scroll', () => {
    raiz.setAttribute('data-aviso-rolando', '');
    clearTimeout(parou);
    parou = window.setTimeout(() => raiz.removeAttribute('data-aviso-rolando'), AVISO_VOLTA_DEPOIS_DE_PARAR_MS);
  }, { passive: true });
})();

/* ---------- Gaveta de contato ---------- */
// O comportamento da gaveta da prévia em React (GavetaDeContato, D-078): erro embaixo de cada campo e o alerta no fim,
// "Outro" que abre o campo de descrição, dias em caixas de marcar, botão com "Enviando…" e o estado final de sucesso.
// A linha gravada em "contatos", os eventos de medição e o rascunho no navegador são os de sempre.
const backdrop = $('drawer-backdrop');
const drawer = $('contact-drawer');
const contactForm = $<HTMLFormElement>('contact-form');
const success = $('contact-success');
const submitBar = $('drawer-submit-bar');
const footer = $('drawer-footer');
const header = $('drawer-header');
const submitBtn = $<HTMLButtonElement>('btn-submit-contact');
const submitAnuncio = $('btn-submit-anuncio');
const contactError = $('contact-error');
let lastFocus: HTMLElement | null = null;
let enviando = false;

// Mensagens do alerta: título (o que aconteceu) e descrição (o que fazer), o padrão de mensagem do Alert do DS.
const MENSAGEM_DE_ERRO = { titulo: 'Não foi possível enviar', descricao: 'Preencha os campos obrigatórios (*) e confira o e-mail e o telefone.' };
const MENSAGEM_DE_FALHA = { titulo: 'Não foi possível enviar sua mensagem', descricao: 'Verifique sua conexão e tente novamente.' };

/** Volta do estado final ao formulário (ao fechar a gaveta depois de enviar, como na prévia). */
function mostrarFormulario() {
  success.hidden = true;
  contactForm.hidden = false;
  delete header.dataset.estado;
  submitBar.hidden = false;
  footer.hidden = false;
}

function openDrawer() {
  (window as any).dmEvento?.('contato_aberto');
  lastFocus = document.activeElement as HTMLElement | null;
  drawer.classList.remove('invisible');
  requestAnimationFrame(() => {
    backdrop.classList.remove('pointer-events-none', 'opacity-0');
    drawer.classList.remove('translate-x-full');
  });
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    if (success.hidden) contactForm.querySelector<HTMLInputElement>('input')?.focus();
  }, 300);
}

function closeDrawer() {
  drawer.classList.add('translate-x-full');
  backdrop.classList.add('opacity-0');
  setTimeout(() => {
    backdrop.classList.add('pointer-events-none');
    drawer.classList.add('invisible');
    document.body.style.overflow = '';
    if (!success.hidden) mostrarFormulario();
    // Se o botão de origem sumiu (Contato dentro do menu sanduíche), o foco volta para o botão do menu.
    (lastFocus && lastFocus.offsetParent ? lastFocus : document.getElementById('menu-botao'))?.focus();
  }, 300);
}

document.querySelectorAll('[data-open-contact]').forEach((b) => b.addEventListener('click', openDrawer));
travarFoco(drawer, () => !drawer.classList.contains('translate-x-full'));
$('btn-close-drawer').addEventListener('click', closeDrawer);
$('btn-success-close').addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !drawer.classList.contains('translate-x-full')) closeDrawer();
});

/* Tipo de negócio: "Outro" abre o campo de descrição embaixo das opções, com o foco nele, e só então ele é obrigatório.
   Com outra opção, o campo some (o texto fica guardado, se a pessoa voltar ao "Outro"). */
const outroBloco = $('contato-negocio-outro-bloco');
const outroInput = $<HTMLInputElement>('contato-negocio-outro');
const tipoEscolhido = () => contactForm.querySelector<HTMLInputElement>('input[name="tipo_negocio"]:checked')?.value ?? '';
function atualizarOutro(focar: boolean) {
  const outro = tipoEscolhido() === 'Outro';
  outroBloco.hidden = !outro;
  outroInput.required = outro;
  if (outro && focar) requestAnimationFrame(() => outroInput.focus());
}
contactForm.querySelectorAll<HTMLInputElement>('input[name="tipo_negocio"]').forEach((r) => r.addEventListener('change', () => atualizarOutro(true)));

/* Máscara de telefone: (41) 99999-9999 ou (41) 3333-4444 */
const phoneInput = contactForm.querySelector<HTMLInputElement>('input[name="telefone"]')!;
function maskPhone(value: string) {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : '';
  const ddd = `(${d.slice(0, 2)}) `;
  const rest = d.slice(2);
  if (rest.length <= 4) return ddd + rest;
  const split = d.length === 11 ? 5 : 4;
  return ddd + rest.slice(0, split) + '-' + rest.slice(split);
}
phoneInput.addEventListener('input', () => {
  phoneInput.value = maskPhone(phoneInput.value);
});
const phoneDigits = () => phoneInput.value.replace(/\D/g, '').length;

/* Validação: as mesmas regras de sempre (obrigatórios, e-mail e telefone com DDD) e, com "Outro", a descrição.
   Cada campo com problema ganha a mensagem do DS embaixo dele, o rótulo em vermelho e aria-invalid. */
type Erro = { id: string; texto: string; ok: () => boolean; controles: () => HTMLElement[]; bloco?: string };
const valor = (nome: string) => String(new FormData(contactForm).get(nome) ?? '').trim();
const campo = (id: string) => () => [$(id)];
const ERROS: Erro[] = [
  { id: 'contato-nome', texto: 'Informe o seu nome.', ok: () => !!valor('nome'), controles: campo('contato-nome') },
  { id: 'contato-email', texto: 'Informe um e-mail válido.', ok: () => EMAIL_RE.test(valor('email')), controles: campo('contato-email') },
  { id: 'contato-telefone', texto: 'Informe um telefone com DDD.', ok: () => phoneDigits() >= 10, controles: campo('contato-telefone') },
  { id: 'contato-empresa', texto: 'Informe o nome da empresa.', ok: () => !!valor('empresa'), controles: campo('contato-empresa') },
  { id: 'contato-cargo', texto: 'Informe o seu cargo ou função.', ok: () => !!valor('cargo'), controles: campo('contato-cargo') },
  { id: 'contato-negocio', texto: 'Escolha o tipo do seu negócio.', ok: () => !!tipoEscolhido(), bloco: 'contato-negocio-bloco',
    controles: () => [...contactForm.querySelectorAll<HTMLElement>('input[name="tipo_negocio"]')] },
  { id: 'contato-negocio-outro', texto: 'Descreva o seu tipo de negócio.', ok: () => tipoEscolhido() !== 'Outro' || !!valor('tipo_negocio_outro'), controles: campo('contato-negocio-outro') },
  { id: 'contato-assunto', texto: 'Escolha o assunto.', ok: () => !!valor('assunto'), controles: campo('contato-assunto') },
  { id: 'contato-mensagem', texto: 'Conte um pouco sobre o seu desafio.', ok: () => !!valor('mensagem'), controles: campo('contato-mensagem') },
  { id: 'contato-dias', texto: 'Escolha pelo menos um dia.', ok: () => !!contactForm.querySelector('input[name="dias"]:checked'), bloco: 'contato-dias',
    controles: () => [...contactForm.querySelectorAll<HTMLElement>('input[name="dias"]')] },
  { id: 'contato-periodo', texto: 'Escolha o período.', ok: () => !!valor('periodo'), controles: campo('contato-periodo') },
];

/** Liga ou desliga o erro de um campo; o aria-describedby de fora (ajuda, descrição) é mantido. */
function marcarErro(e: Erro, ruim: boolean) {
  const msg = $(`${e.id}-erro`);
  const idErro = `${e.id}-erro`;
  if (ruim && msg.hidden) msg.querySelector('.contato-erro__texto')!.textContent = e.texto;
  msg.hidden = !ruim;
  const bloco = e.bloco ? $(e.bloco) : $(e.id).closest<HTMLElement>('.contato-campo');
  if (bloco) bloco.toggleAttribute('data-invalido', ruim);
  // O grupo (rádios, dias) leva o erro na descrição; cada campo, no seu próprio aria-describedby (o erro primeiro).
  const descritos = e.bloco ? [$(e.bloco).querySelector<HTMLElement>('[role="radiogroup"]') ?? $(e.bloco)] : e.controles();
  for (const el of descritos) {
    const ids = (el.getAttribute('aria-describedby') ?? '').split(' ').filter((x) => x && x !== idErro);
    const novos = ruim ? [idErro, ...ids] : ids;
    if (novos.length) el.setAttribute('aria-describedby', novos.join(' ')); else el.removeAttribute('aria-describedby');
  }
  for (const el of e.controles()) {
    if (ruim) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }
  // A ajuda do campo de mensagem dá lugar ao erro (Campo do DS)
  if (e.id === 'contato-mensagem') $('contato-mensagem-ajuda').hidden = ruim;
}

function validate(): boolean {
  let ok = true;
  for (const e of ERROS) {
    const ruim = !e.ok();
    marcarErro(e, ruim);
    if (ruim) ok = false;
  }
  return ok;
}

// Depois da primeira tentativa, os erros acompanham o que a pessoa corrige.
let tentou = false;
contactForm.addEventListener('input', () => { if (tentou) validate(); });
contactForm.addEventListener('change', () => { if (tentou) validate(); });

function mostrarAlerta({ titulo, descricao }: { titulo: string; descricao: string }) {
  $('contact-error-titulo').textContent = titulo;
  $('contact-error-descricao').textContent = descricao;
  contactError.hidden = false;
}

function estadoDoBotao(estado: 'parado' | 'enviando') {
  enviando = estado === 'enviando';
  submitBtn.dataset.estado = estado;
  if (enviando) { submitBtn.setAttribute('aria-busy', 'true'); submitBtn.setAttribute('aria-disabled', 'true'); }
  else { submitBtn.removeAttribute('aria-busy'); submitBtn.removeAttribute('aria-disabled'); }
  submitAnuncio.textContent = enviando ? 'Enviando…' : '';
}

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (enviando) return;
  tentou = true;
  if (!validate()) {
    mostrarAlerta(MENSAGEM_DE_ERRO);
    // Leva o foco (e a rolagem da gaveta) ao primeiro campo com problema.
    requestAnimationFrame(() => contactForm.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
    return;
  }
  contactError.hidden = true;
  const fd = new FormData(contactForm);
  const text = (k: string) => String(fd.get(k) ?? '').trim();
  const tipo = text('tipo_negocio');
  const row = {
    nome: text('nome'),
    email: text('email'),
    telefone: text('telefone'),
    empresa: text('empresa'),
    cargo: text('cargo'),
    tipo_negocio: tipo,
    tipo_negocio_outro: tipo === 'Outro' ? text('tipo_negocio_outro') || null : null,
    assunto: text('assunto'),
    mensagem: text('mensagem'),
    dias_preferidos: fd.getAll('dias').map(String),
    periodo: text('periodo'),
  };
  estadoDoBotao('enviando');
  try {
    await insert('contatos', row);
    contactForm.reset();
    tentou = false;
    for (const erro of ERROS) marcarErro(erro, false);
    atualizarOutro(false);
    try { localStorage.removeItem('dm-contato-rascunho'); } catch { /* sem armazenamento */ }
    contactForm.hidden = true;
    submitBar.hidden = true;
    footer.hidden = true;
    header.dataset.estado = 'final'; // só o botão de fechar continua, no canto
    (window as any).dmEvento?.('contato_enviado');
    success.hidden = false;
    $('contact-success-title').focus({ preventScroll: true });
  } catch (err) {
    console.error(err);
    mostrarAlerta(MENSAGEM_DE_FALHA);
  } finally {
    estadoDoBotao('parado');
  }
});

/* CampoDeEmail do DS: sugestões de domínio em pílulas embaixo do campo, enquanto ele tem o foco. */
// Os mesmos domínios do sugerirEmail, logo abaixo (DOMINIOS).
function sugestoesDeEmail(v: string) {
  const at = v.indexOf('@');
  const usuario = at < 0 ? v : v.slice(0, at), dom = at < 0 ? '' : v.slice(at + 1).toLowerCase();
  if (!usuario || /\s/.test(usuario)) return [];
  return DOMINIOS.filter((d) => d.startsWith(dom) && d !== dom).slice(0, 4).map((d) => `${usuario}@${d}`);
}
(() => {
  const inp = $<HTMLInputElement>('contato-email');
  const bloco = inp.closest<HTMLElement>('.contato-campo-de-email')!;
  const caixa = bloco.querySelector<HTMLElement>('.contato-sugestoes')!;
  const anuncio = bloco.querySelector<HTMLElement>('[aria-live]')!;
  let emFoco = false;
  const atualizar = () => {
    const opcoes = emFoco ? sugestoesDeEmail(inp.value.trim()) : [];
    caixa.replaceChildren(...opcoes.map((o) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'contato-sugestao';
      const t = document.createElement('span');
      t.textContent = o;
      b.append(t);
      b.addEventListener('mousedown', (e) => e.preventDefault());
      b.addEventListener('click', () => {
        inp.value = o;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        emFoco = false;
        atualizar();
        inp.focus();
      });
      return b;
    }));
    caixa.hidden = !opcoes.length;
    anuncio.textContent = opcoes.length ? `${opcoes.length} ${opcoes.length === 1 ? 'sugestão de e-mail' : 'sugestões de e-mail'}` : '';
  };
  inp.addEventListener('input', atualizar);
  bloco.addEventListener('focusin', () => { emFoco = true; atualizar(); });
  bloco.addEventListener('focusout', (e) => {
    if (!bloco.contains(e.relatedTarget as Node)) { emFoco = false; atualizar(); }
  });
})();

/* ---------- Sugestão de domínio nos campos de e-mail ---------- */
const DOMINIOS = ['gmail.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'yahoo.com.br', 'live.com', 'uol.com.br', 'terra.com.br'];
export function sugerirEmail(inp: HTMLInputElement, flutuante: boolean) {
  const box = document.createElement('div');
  box.className = flutuante
    ? 'hidden absolute left-0 right-0 top-full mt-2 z-20 flex flex-wrap gap-1.5 p-2 bg-white rounded-xl shadow-lg border border-slate-100'
    : 'hidden flex flex-wrap gap-1.5 mt-2';
  box.setAttribute('aria-label', 'Sugestões de e-mail');
  inp.after(box);
  const atualizar = () => {
    const v = inp.value.trim(), at = v.indexOf('@');
    const usuario = at < 0 ? v : v.slice(0, at), dom = at < 0 ? '' : v.slice(at + 1).toLowerCase();
    const opcoes = usuario && !/\s/.test(usuario) ? DOMINIOS.filter((d) => d.startsWith(dom) && d !== dom).slice(0, 4) : [];
    box.replaceChildren(...opcoes.map((d) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 hover:border-brand-red hover:text-brand-red cursor-pointer';
      b.textContent = usuario + '@' + d;
      b.addEventListener('mousedown', (e) => e.preventDefault());
      b.addEventListener('click', () => {
        inp.value = usuario + '@' + d;
        box.classList.add('hidden');
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
      return b;
    }));
    box.classList.toggle('hidden', !opcoes.length || document.activeElement !== inp);
  };
  inp.addEventListener('input', atualizar);
  inp.addEventListener('focus', atualizar);
  inp.addEventListener('blur', () => setTimeout(() => box.classList.add('hidden'), 150));
}


/* ---------- Rascunho do formulário de contato (fica só neste navegador) ---------- */
const RASCUNHO = 'dm-contato-rascunho';
function salvarRascunho() {
  const r: Record<string, string | string[]> = {};
  contactForm.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input[name], select[name], textarea[name]').forEach((el) => {
    if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) {
      const atual = (r[el.name] as string[]) || [];
      r[el.name] = el.checked ? [...atual, el.value] : atual;
    } else r[el.name] = el.value;
  });
  try { localStorage.setItem(RASCUNHO, JSON.stringify(r)); } catch { /* sem armazenamento */ }
}
function restaurarRascunho() {
  let r: Record<string, string | string[]> | null = null;
  try { r = JSON.parse(localStorage.getItem(RASCUNHO) || 'null'); } catch { r = null; }
  if (!r) return;
  contactForm.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input[name], select[name], textarea[name]').forEach((el) => {
    const v = r![el.name];
    if (v == null) return;
    if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) el.checked = Array.isArray(v) && v.includes(el.value);
    else el.value = String(v);
  });
  atualizarOutro(false);
}
restaurarRascunho();
contactForm.addEventListener('input', salvarRascunho);
contactForm.addEventListener('change', salvarRascunho);

/* ---------- Menu sanduíche (celular) ---------- */
(() => {
  const botao = document.getElementById('menu-botao') as HTMLButtonElement | null;
  const painel = document.getElementById('menu-mobile');
  if (!botao || !painel) return;
  // Painel em "bottom sheet": sobe de baixo para cima ao abrir e desce ao fechar.
  // Vai para o <body> para ficar fixo na tela (o cabeçalho tem blur, que prenderia o position: fixed).
  const fundo = document.getElementById('menu-fundo');
  document.body.appendChild(painel);
  if (fundo) document.body.appendChild(fundo);
  const definir = (aberto: boolean) => {
    painel.classList.toggle('aberto', aberto);
    fundo?.classList.toggle('aberto', aberto);
    document.documentElement.classList.toggle('menu-aberto', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  };
  document.getElementById('menu-fechar')?.addEventListener('click', () => { definir(false); botao.focus(); });
  fundo?.addEventListener('click', () => definir(false));
  const aberto = () => botao.getAttribute('aria-expanded') === 'true';
  // O botão de fechar fica dentro do painel; o foco circula só pelo menu enquanto ele estiver aberto.
  travarFoco(painel, aberto);
  botao.addEventListener('click', () => {
    const abrir = !aberto();
    definir(abrir);
    if (abrir) setTimeout(() => painel.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }), 50);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && aberto()) { definir(false); botao.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (aberto() && !painel.contains(e.target as Node) && !botao.contains(e.target as Node)) definir(false);
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', (m) => { if (m.matches) definir(false); });
  // Contato dentro do menu: fecha o menu antes de abrir a gaveta.
  painel.querySelectorAll('[data-open-contact]').forEach((b) => b.addEventListener('click', () => definir(false)));
})();

/* ---------- Faixa de fundo atrás do menu (desktop): clara sobre seções claras, escura sobre seções escuras ---------- */
(() => {
  const header = document.getElementById('site-header');
  if (!header || !window.matchMedia('(min-width: 1024px)').matches) return;
  const corDeFundo = (el: Element | null): [number, number, number] | null => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const c = getComputedStyle(n);
      const m = c.backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.5)) return [+m[0], +m[1], +m[2]];
      if (c.backgroundImage !== 'none' && n instanceof HTMLElement && n.matches('section')) {
        const g = c.backgroundImage.match(/rgba?\(([^)]+)\)/);
        if (g) { const v = g[1].split(',').map(Number); return [v[0], v[1], v[2]]; }
      }
    }
    return null;
  };
  let pendente = false;
  const avaliar = () => {
    pendente = false;
    const y = header.getBoundingClientRect().bottom + 12;
    const sob = document.elementsFromPoint(window.innerWidth / 2, y).find((el) => !header.contains(el));
    const cor = corDeFundo(sob || null);
    const escuro = !!cor && (0.2126 * cor[0] + 0.7152 * cor[1] + 0.0722 * cor[2]) < 110;
    header.classList.toggle('sobre-escuro', escuro);
  };
  window.addEventListener('scroll', () => { if (!pendente) { pendente = true; requestAnimationFrame(avaliar); } }, { passive: true });
  avaliar();
})();
