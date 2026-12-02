"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "./utils";
import { rolarAte, alturaDoCabecalho } from "./menu-de-ancoras";

// No servidor não existe layout: useEffect lá, useLayoutEffect no navegador (a medida entra antes da pintura).
const useLayoutSeguro = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * HeroComAba e AbaSaibaMais (hero com a aba "Saiba mais")
 *
 * O hero das páginas do site do estúdio (página inicial, Projeto Piloto e Rede de Parceiros), como está no ar: um painel
 * grande e arredondado com uma aba branca recortada no centro da base, com "Saiba mais" e a seta numa cápsula. A aba
 * tem a cor da seção seguinte, então ela e a seção viram uma peça só.
 *
 * - Computador (a partir de 1024 px): painel com 16 px de respiro em volta e cantos de 32 px; aba de 320 × 56 com o
 *   topo em cantos de 40 px, texto de 16 px e cápsula de 20 × 32. A aba sobe da base ao abrir a página e leva à seção
 *   seguinte com rolagem suave (instantânea com "menos movimento"), pondo o foco nela.
 * - Celular e tablet: o hero vai de ponta a ponta; a seção seguinte é um cartão branco com cantos de 28 px e a aba
 *   pequena (132 × 28, texto de 12 px) no centro, com área de toque de 44 px.
 * - Dois estados no celular e no tablet (sobePorCima, o padrão): na abertura, o hero termina exatamente na dobra (a
 *   borda de baixo da tela) e só aparecem a aba "Saiba mais ↓" e a borda arredondada do cartão, sem nada da seção
 *   seguinte. Tocar na aba, ou deslizar ou rolar para cima no hero, faz o cartão subir sozinho, num movimento só (tokens
 *   --duration-xslow e --ease-in-out), e grudar com o topo a 8 px abaixo do cabeçalho (--hero-folga). Não há arraste
 *   gradual. Grudado, o conteúdo do cartão rola por baixo da borda dele e a aba mostra "Saiba mais ↑"; tocar nela, ou
 *   voltar ao começo do conteúdo e puxar para baixo, devolve tudo ao estado inicial, também num movimento só. Com "menos
 *   movimento", as duas passagens são instantâneas. A aba é um botão com aria-expanded: ao abrir, o foco vai para a
 *   seção do cartão; ao fechar, volta para a aba.
 * - alvo: id da seção que recebe o foco ("#sobre"); sem ele, o elemento logo depois do hero.
 * - corDaAba: cor da seção seguinte, por token (padrão: var(--card), o branco). fundo: cor do painel (padrão: o cinza
 *   do fundo da página).
 * - telaCheia (padrão): o painel ocupa a primeira tela e a aba fica na dobra, nunca no meio. No celular e no tablet, a
 *   altura é a da tela visível (100svh, com 100vh de reserva) menos o que fica acima do hero (o cabeçalho do site); numa
 *   caixa com rolagem própria (raiz), a altura da caixa nessa conta. No computador, a primeira tela menos o respiro.
 * - espiada: exceção do site Dani Moscatelli. Deixa 96 px da seção seguinte à mostra na dobra (--hero-espiada). Fora
 *   desse site, não use: na dobra só aparece a aba.
 * - topo: altura do que fica acima do hero na primeira tela. "auto" (padrão) mede a distância do hero ao começo da
 *   página (0 quando o cabeçalho flutua por cima do hero); em CSS puro, a variável --altura-cabecalho.
 * - deslocamento: altura do cabeçalho fixo, abaixo do qual o cartão gruda ("auto": a maior entre o topo e a altura do
 *   cabeçalho do site, --altura-cabecalho).
 * - tela: força o desenho de celular ou de computador (demonstrações).
 *
 * Classes de CSS puro (páginas em HTML): .ds-hero-com-aba > .ds-hero-com-aba-painel > a.ds-aba-saiba-mais com
 * span.ds-aba-saiba-mais-seta; com data-sobe, logo depois do hero, div.ds-hero-com-aba-tampa com a aba do celular
 * (data-aberto no estado grudado). Mesma API no DS FindLook.
 */

type Raiz = React.RefObject<HTMLElement | null>;

/** Lê um token de movimento do DS: a duração em ms e a curva (cubic-bezier) como função. */
function tokenDeMovimento(duracao: string, curva: string): [number, (x: number) => number] {
  const raiz = getComputedStyle(document.documentElement);
  const d = raiz.getPropertyValue(duracao).trim();
  const ms = d.endsWith("ms") ? parseFloat(d) : d.endsWith("s") ? parseFloat(d) * 1000 : NaN;
  const n = raiz.getPropertyValue(curva).match(/-?[\d.]+/g)?.map(Number) ?? [];
  const [x1, y1, x2, y2] = n.length === 4 ? n : [0.42, 0, 0.58, 1];
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const fx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const fy = (t: number) => ((ay * t + by) * t + cy) * t;
  const curvaFn = (x: number) => {
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 24; i++) {
      const v = fx(t);
      if (Math.abs(v - x) < 1e-5) break;
      if (v < x) lo = t; else hi = t;
      t = (lo + hi) / 2;
    }
    return fy(t);
  };
  return [Number.isFinite(ms) && ms > 0 ? ms : 600, curvaFn];
}

/**
 * Rola a caixa (ou a janela) até `destino` num movimento só, com os tokens de movimento do DS (--duration-xslow,
 * --ease-in-out); instantâneo com "menos movimento". Chama `fim` ao chegar e devolve uma função que interrompe.
 */
function animarRolagem(caixa: HTMLElement | null, destino: number, fim: () => void): () => void {
  const ir = (y: number) => (caixa ?? window).scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
  const inicio = caixa ? caixa.scrollTop : window.scrollY;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(destino - inicio) < 1) {
    ir(destino);
    fim();
    return () => {};
  }
  const [duracao, curva] = tokenDeMovimento("--duration-xslow", "--ease-in-out");
  let quadro = 0;
  let comeco = 0;
  const passo = (agora: number) => {
    if (!comeco) comeco = agora;
    const x = Math.min(1, (agora - comeco) / duracao);
    ir(inicio + (destino - inicio) * curva(x));
    if (x < 1) quadro = requestAnimationFrame(passo);
    else fim();
  };
  quadro = requestAnimationFrame(passo);
  return () => cancelAnimationFrame(quadro);
}

/** O elemento logo depois do hero (pulando a tampa do celular). */
function depoisDoHero(hero: Element | null): HTMLElement | null {
  let el = hero?.nextElementSibling as HTMLElement | null;
  if (el?.classList.contains("ds-hero-com-aba-tampa")) el = el.nextElementSibling as HTMLElement | null;
  return el;
}

/** A seção de destino: o id de `alvo` ("#sobre"), procurado na caixa ou na página; sem ele, o elemento depois do hero. */
function secaoDeDestino(alvo: string | undefined, caixa: HTMLElement | null, hero: Element | null): HTMLElement | null {
  if (alvo && alvo.startsWith("#") && alvo.length > 1) {
    const id = alvo.slice(1);
    return caixa?.querySelector<HTMLElement>(`#${CSS.escape(id)}`) ?? document.getElementById(id);
  }
  return alvo ? null : depoisDoHero(hero);
}

function SetaDaAba() {
  return (
    <span className="ds-aba-saiba-mais-seta" aria-hidden>
      <ArrowDown strokeWidth={2} />
    </span>
  );
}

export type AbaSaibaMaisProps = Omit<React.ComponentProps<"a">, "children"> & {
  rotulo?: string;
  /** id da seção de destino ("#sobre"). Sem ele, a seção logo depois do hero. */
  alvo?: string;
  raiz?: Raiz;
  deslocamento?: number | "auto";
};

/** A aba como link (a do painel: computador, ou celular sem sobePorCima): rolagem suave até a seção, que recebe o foco. */
function AbaSaibaMais({ rotulo = "Saiba mais", alvo, raiz, deslocamento = "auto", href, onClick, className, ...props }: AbaSaibaMaisProps) {
  const destino = alvo ?? href;
  const ir = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    const el = secaoDeDestino(destino, raiz?.current ?? null, e.currentTarget.closest(".ds-hero-com-aba"));
    if (!el) return;
    e.preventDefault();
    rolarAte(el, { raiz, deslocamento });
  };
  return (
    <a data-slot="aba-saiba-mais" href={destino ?? "#"} onClick={ir} className={cn("ds-aba-saiba-mais", className)} {...props}>
      {rotulo}
      <SetaDaAba />
    </a>
  );
}

export type HeroComAbaProps = React.ComponentProps<"section"> & {
  rotulo?: string;
  alvo?: string;
  corDaAba?: string;
  fundo?: string;
  telaCheia?: boolean;
  /** Exceção do site Dani Moscatelli: deixa 96 px da seção seguinte à mostra na dobra (padrão: não). */
  espiada?: boolean;
  tela?: "auto" | "celular" | "computador";
  raiz?: Raiz;
  deslocamento?: number | "auto";
  /** No celular e no tablet, o hero fica parado atrás e o cartão da seção seguinte sobe por cima dele, em dois
   *  estados: na dobra ou grudado abaixo do cabeçalho (padrão: sim). */
  sobePorCima?: boolean;
  /** Altura do que fica acima do hero na primeira tela (o cabeçalho do site), para a aba cair na dobra. "auto" (padrão)
   *  mede a distância do hero ao começo da página ou da caixa com rolagem própria. */
  topo?: number | "auto";
  /** Classes do painel arredondado (o fundo, o respiro interno do conteúdo). */
  classNamePainel?: string;
};

/** Distância do dedo (px) que já conta como deslizar para cima ou para baixo. */
const LIMIAR_DO_TOQUE = 12;

function HeroComAba({
  rotulo,
  alvo,
  corDaAba,
  fundo,
  telaCheia = true,
  espiada = false,
  tela = "auto",
  raiz,
  deslocamento,
  topo = "auto",
  sobePorCima = true,
  classNamePainel,
  className,
  style,
  children,
  ...props
}: HeroComAbaProps) {
  const vars = {
    ...(corDaAba ? { "--hero-aba-cor": corDaAba } : {}),
    ...(fundo ? { "--hero-fundo": fundo } : {}),
  } as React.CSSProperties;
  const refHero = React.useRef<HTMLElement>(null);
  const refTampa = React.useRef<HTMLDivElement>(null);
  const refBotao = React.useRef<HTMLButtonElement>(null);
  const refAcima = React.useRef(0);
  const refAlvo = React.useRef(alvo);
  refAlvo.current = alvo;
  const refAlternar = React.useRef<() => void>(() => {});
  const [aberto, setAberto] = React.useState(false);
  const tamp = tela === "auto" ? undefined : tela;
  const textoDaAba = rotulo ?? "Saiba mais";

  /* Tela cheia: a aba na dobra. A altura da tela visível vem do CSS (100svh); aqui entram só a altura do que fica
     acima do hero (--hero-topo) e, numa caixa com rolagem própria, a altura da caixa (--hero-tela). */
  useLayoutSeguro(() => {
    const hero = refHero.current;
    if (!hero || !telaCheia) return;
    // A caixa (raiz) recebe a ref depois dos filhos: quando ainda não existe, a medida espera o próximo quadro
    // (antes da pintura).
    let caixa = raiz?.current ?? null;
    const medir = () => {
      const tela = caixa ? caixa.clientHeight : window.innerHeight;
      let acima = 0;
      if (typeof topo === "number") acima = topo;
      else {
        // Com o cartão subindo por cima, o hero fica grudado e a posição dele na tela muda ao rolar: o começo dele na
        // página sai da tampa, que rola normalmente logo abaixo.
        const tampa = refTampa.current;
        const visivel = tampa && tampa.offsetParent !== null;
        const ref = visivel ? tampa! : hero;
        const extra = visivel ? hero.offsetHeight - tampa!.offsetHeight : 0;
        const y = (caixa
          ? ref.getBoundingClientRect().top - caixa.getBoundingClientRect().top + caixa.scrollTop
          : ref.getBoundingClientRect().top + window.scrollY) - extra;
        acima = y > 0 && y < tela / 2 ? y : 0;
      }
      refAcima.current = Math.round(acima);
      hero.style.setProperty("--hero-topo", `${Math.round(acima)}px`);
      if (caixa) hero.style.setProperty("--hero-tela", `${caixa.clientHeight}px`);
    };
    const observador = typeof ResizeObserver !== "undefined" ? new ResizeObserver(medir) : null;
    const comecar = () => {
      caixa = raiz?.current ?? null;
      medir();
      if (caixa) observador?.observe(caixa);
    };
    let quadro = 0;
    if (raiz && !caixa) quadro = requestAnimationFrame(comecar);
    else comecar();
    window.addEventListener("resize", medir);
    return () => {
      cancelAnimationFrame(quadro);
      observador?.disconnect();
      window.removeEventListener("resize", medir);
      hero.style.removeProperty("--hero-topo");
      hero.style.removeProperty("--hero-tela");
    };
  }, [raiz, telaCheia, topo]);

  /* Celular e tablet: os dois estados do cartão. Inicial: a rolagem no começo, o hero inteiro na tela e só a aba e a
     borda do cartão na dobra. Grudado (aberto): a rolagem na posição em que a tampa gruda abaixo do cabeçalho
     (--hero-parada + --hero-folga); dali para baixo, o conteúdo rola normalmente por baixo da tampa. Entre um e outro
     nunca há arraste: tocar na aba, deslizar, rolar a roda do mouse ou usar as teclas de rolagem dispara a passagem
     inteira, num movimento só; durante ela, a rolagem da pessoa fica parada. Quando a tampa gruda, o hero passa para a
     frente das seções, recortado na faixa do cabeçalho, da folga e dos cantos (data-colada). */
  React.useEffect(() => {
    const tampa = refTampa.current;
    const hero = refHero.current;
    const botao = refBotao.current;
    if (!tampa || !hero || !botao || !sobePorCima) return;
    const caixa: HTMLElement | null = raiz?.current ?? null;
    const fonte: HTMLElement | Window = caixa ?? window;
    let quadro = 0;
    let parada = -1;
    let pararPassagem: (() => void) | null = null;
    let destinoDaPassagem = 0;
    let travaDaRoda = 0;
    let anterior = caixa ? caixa.scrollTop : window.scrollY;
    let direcao = 0;
    let abertoAgora = false;
    let toque: { x: number; y: number; rolagem: number; modo: "inicial" | "topo" | "puxando" | "livre" | "feito" } | null = null;

    const pos = () => (caixa ? caixa.scrollTop : window.scrollY);
    const irJa = (y: number) => fonte.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
    const ativo = () => {
      const e = getComputedStyle(tampa);
      return e.display !== "none" && e.position === "sticky";
    };
    const naRolagem = (el: Element) => {
      const r = el.getBoundingClientRect();
      return caixa ? r.top - caixa.getBoundingClientRect().top - caixa.clientTop + caixa.scrollTop : r.top + window.scrollY;
    };
    const atualizarParada = () => {
      const nova = typeof deslocamento === "number" ? deslocamento : Math.max(refAcima.current, alturaDoCabecalho(caixa));
      if (nova !== parada) {
        parada = nova;
        hero.style.setProperty("--hero-parada", `${parada}px`);
        tampa.style.setProperty("--hero-parada", `${parada}px`);
        // Onde termina a borda do cartão grudado: um menu de âncoras fixo logo depois gruda ali, sem cobrir a aba.
        tampa.parentElement?.style.setProperty("--hero-cartao-topo", `${(parseFloat(getComputedStyle(tampa).top) || 0) + tampa.offsetHeight}px`);
      }
    };
    /** Rolagem com o cartão grudado: o começo natural da tampa menos o topo em que ela gruda. O começo natural sai do
     *  primeiro elemento depois dela que não gruda (um menu de âncoras fixo logo abaixo, por exemplo, pode estar
     *  grudado), menos a altura do que fica entre os dois. */
    const posicaoAberta = () => {
      atualizarParada();
      let natural = naRolagem(tampa);
      let entre = tampa.offsetHeight;
      for (let el = tampa.nextElementSibling as HTMLElement | null; el; el = el.nextElementSibling as HTMLElement | null) {
        const estilo = getComputedStyle(el);
        if (estilo.position !== "sticky" && estilo.position !== "fixed") {
          natural = naRolagem(el) - (parseFloat(estilo.marginTop) || 0) - entre;
          break;
        }
        if (estilo.position === "sticky") entre += el.offsetHeight + (parseFloat(estilo.marginTop) || 0) + (parseFloat(estilo.marginBottom) || 0);
      }
      const maximo = caixa ? caixa.scrollHeight - caixa.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(maximo, natural - (parseFloat(getComputedStyle(tampa).top) || 0)));
    };
    const focoNoCartao = () => {
      const ativoEl = document.activeElement;
      return !!ativoEl && ativoEl !== document.body && ativoEl !== caixa && !hero.contains(ativoEl);
    };
    const passagem = (destino: number, depois?: () => void) => {
      pararPassagem?.();
      destinoDaPassagem = destino;
      let chegou = false;
      const parar = animarRolagem(caixa, destino, () => {
        chegou = true;
        pararPassagem = null;
        travaDaRoda = performance.now() + 200;
        anterior = pos();
        ver();
        depois?.();
      });
      if (!chegou) pararPassagem = parar;
    };
    const abrir = (comFoco: boolean) => {
      if (comFoco) {
        const el = secaoDeDestino(refAlvo.current, caixa, hero) ?? (tampa.nextElementSibling as HTMLElement | null);
        if (el) {
          if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
          el.classList.add("ds-alvo-de-ancora");
          el.focus({ preventScroll: true });
        }
      }
      passagem(posicaoAberta());
    };
    const fechar = (comFoco: boolean) => {
      if (comFoco) botao.focus({ preventScroll: true });
      passagem(0);
    };
    refAlternar.current = () => {
      if (!ativo()) return;
      const estaAberto = pararPassagem ? destinoDaPassagem > 0 : pos() >= posicaoAberta() - 0.5;
      if (estaAberto) fechar(true);
      else abrir(true);
    };

    function ver() {
      quadro = 0;
      // Uma função declarada não herda a checagem de nulo feita acima: confere de novo (o produto compila em modo estrito).
      if (!hero || !tampa) return;
      let y = pos();
      if (!ativo()) {
        hero.removeAttribute("data-colada");
        if (abertoAgora) { abertoAgora = false; setAberto(false); }
        anterior = y;
        return;
      }
      const P = posicaoAberta();
      if (y !== anterior) direcao = y > anterior ? 1 : -1;
      if (!pararPassagem && y > 0.5 && y < P - 0.5) {
        // Fora dos dois estados (barra de rolagem, foco que levou a rolagem, fim de um toque livre): vindo do conteúdo,
        // para no começo dele; vindo do hero, completa a passagem no sentido em que a pessoa ia.
        if (anterior >= P - 0.5) { irJa(P); y = P; }
        else if (!toque) { if (direcao > 0) abrir(false); else fechar(false); }
      }
      anterior = y;
      const novo = y >= P - 0.5 || (!!pararPassagem && destinoDaPassagem > 0);
      if (novo !== abertoAgora) { abertoAgora = novo; setAberto(novo); }
      // Colada: a tampa chegou ao topo em que gruda (o topo da tela ou da caixa mais o top dela).
      const linha = (caixa ? caixa.getBoundingClientRect().top + caixa.clientTop : 0) + (parseFloat(getComputedStyle(tampa).top) || 0);
      hero.toggleAttribute("data-colada", tampa.getBoundingClientRect().top <= linha + 0.5);
    }
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(ver); };
    const naTela = () => {
      // Ao girar ou redimensionar, o cartão grudado continua grudado.
      if (abertoAgora && !pararPassagem && ativo()) { atualizarParada(); irJa(posicaoAberta()); anterior = pos(); }
      pedir();
    };

    /** Durante a passagem (e logo depois, enquanto a roda do mouse ainda vem embalada), a rolagem da pessoa fica parada. */
    const naRoda = (e: WheelEvent) => {
      if (e.ctrlKey || !ativo()) return;
      if (pararPassagem || performance.now() < travaDaRoda) {
        e.preventDefault();
        if (!pararPassagem) travaDaRoda = performance.now() + 200;
        return;
      }
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const y = pos();
      const P = posicaoAberta();
      if (y < P - 0.5) {
        if (e.deltaY > 0) { e.preventDefault(); abrir(false); }
        else if (e.deltaY < 0 && y > 0.5) { e.preventDefault(); fechar(false); }
      } else if (y <= P + 1 && e.deltaY < 0) {
        e.preventDefault();
        fechar(focoNoCartao());
      }
    };

    const noToqueInicio = (e: TouchEvent) => {
      if (e.touches.length !== 1 || !ativo()) { toque = null; return; }
      const t = e.touches[0];
      const y = pos();
      const P = posicaoAberta();
      toque = { x: t.clientX, y: t.clientY, rolagem: y, modo: pararPassagem ? "feito" : y < P - 0.5 ? "inicial" : y <= P + 1 ? "topo" : "livre" };
    };
    const noToqueMove = (e: TouchEvent) => {
      if (!toque || toque.modo === "livre") return;
      const t = e.touches[0];
      const dy = toque.y - t.clientY; // > 0: o dedo sobe (abre); < 0: o dedo desce (fecha)
      const dx = toque.x - t.clientX;
      if (toque.modo === "feito" || pararPassagem) { if (e.cancelable) e.preventDefault(); toque.modo = "feito"; return; }
      if (toque.modo === "inicial") {
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) { toque.modo = "livre"; return; }
        // No começo da página, puxar para baixo fica com o navegador (atualizar a página).
        if (dy < 0 && toque.rolagem <= 0.5) { toque.modo = "livre"; return; }
        if (e.cancelable) e.preventDefault();
        if (dy > LIMIAR_DO_TOQUE) { toque.modo = "feito"; abrir(false); }
        else if (dy < -LIMIAR_DO_TOQUE) { toque.modo = "feito"; fechar(false); }
        return;
      }
      // Cartão grudado, no começo do conteúdo: deslizar para cima rola o conteúdo; puxar para baixo fecha.
      if (toque.modo === "topo") {
        if (dy > 0) { toque.modo = "livre"; return; }
        toque.modo = "puxando";
      }
      if (e.cancelable) e.preventDefault();
      if (dy < -LIMIAR_DO_TOQUE) { toque.modo = "feito"; fechar(focoNoCartao()); }
      else if (dy > 0) irJa(toque.rolagem + dy);
    };
    const noToqueFim = () => { toque = null; pedir(); };

    const naTecla = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !ativo()) return;
      const alvoDaTecla = e.target as HTMLElement | null;
      // Teclas em campos, botões, links e controles são deles; a rolagem que elas causarem é completada em ver().
      if (alvoDaTecla?.closest?.("input, textarea, select, button, a[href], summary, [contenteditable], [role='slider'], [role='spinbutton'], [role='listbox'], [role='menu'], [role='tablist'], [role='radiogroup']")) return;
      const desce = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey);
      const sobe = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey) || e.key === "Home";
      if (!desce && !sobe) return;
      if (pararPassagem) { e.preventDefault(); return; }
      const y = pos();
      const P = posicaoAberta();
      if (y < P - 0.5) {
        if (desce) { e.preventDefault(); abrir(true); }
        else if (y > 0.5) { e.preventDefault(); fechar(false); }
      } else if (y <= P + 1 && sobe) {
        e.preventDefault();
        fechar(true);
      }
    };

    const ouvinteDeTeclas: HTMLElement | Window = caixa ?? window;
    fonte.addEventListener("scroll", pedir, { passive: true });
    fonte.addEventListener("wheel", naRoda as EventListener, { passive: false });
    fonte.addEventListener("touchstart", noToqueInicio as EventListener, { passive: true });
    fonte.addEventListener("touchmove", noToqueMove as EventListener, { passive: false });
    fonte.addEventListener("touchend", noToqueFim, { passive: true });
    fonte.addEventListener("touchcancel", noToqueFim, { passive: true });
    ouvinteDeTeclas.addEventListener("keydown", naTecla as EventListener);
    window.addEventListener("resize", naTela);
    ver();
    return () => {
      cancelAnimationFrame(quadro);
      pararPassagem?.();
      refAlternar.current = () => {};
      fonte.removeEventListener("scroll", pedir);
      fonte.removeEventListener("wheel", naRoda as EventListener);
      fonte.removeEventListener("touchstart", noToqueInicio as EventListener);
      fonte.removeEventListener("touchmove", noToqueMove as EventListener);
      fonte.removeEventListener("touchend", noToqueFim);
      fonte.removeEventListener("touchcancel", noToqueFim);
      ouvinteDeTeclas.removeEventListener("keydown", naTecla as EventListener);
      window.removeEventListener("resize", naTela);
      hero.removeAttribute("data-colada");
      hero.style.removeProperty("--hero-parada");
      tampa.style.removeProperty("--hero-parada");
      tampa.parentElement?.style.removeProperty("--hero-cartao-topo");
    };
  }, [raiz, sobePorCima, deslocamento]);

  const idDoAlvo = alvo?.startsWith("#") && alvo.length > 1 ? alvo.slice(1) : undefined;

  return (
    <>
      <section
        ref={refHero}
        data-slot="hero-com-aba"
        data-tela={tamp}
        data-tela-cheia={telaCheia ? "" : undefined}
        data-espiada={espiada ? "" : undefined}
        data-sobe={sobePorCima ? "" : undefined}
        className={cn("ds-hero-com-aba", className)}
        style={{ ...vars, ...style }}
        {...props}
      >
        <div className={cn("ds-hero-com-aba-painel", classNamePainel)}>
          {children}
          <AbaSaibaMais rotulo={rotulo} alvo={alvo} raiz={raiz} deslocamento={deslocamento} />
        </div>
      </section>
      {sobePorCima && (
        // Celular e tablet: a borda arredondada do cartão da seção seguinte, com a aba (um botão que abre e fecha o cartão).
        <div ref={refTampa} data-slot="hero-com-aba-tampa" data-tela={tamp} data-sobe="" data-aberto={aberto ? "" : undefined} className="ds-hero-com-aba-tampa" style={vars}>
          <button
            ref={refBotao}
            type="button"
            data-slot="aba-saiba-mais"
            data-alvo-compacto=""
            className="ds-aba-saiba-mais"
            aria-expanded={aberto}
            aria-controls={idDoAlvo}
            onClick={() => refAlternar.current()}
          >
            {textoDaAba}
            <SetaDaAba />
          </button>
        </div>
      )}
    </>
  );
}

export { HeroComAba, AbaSaibaMais };
