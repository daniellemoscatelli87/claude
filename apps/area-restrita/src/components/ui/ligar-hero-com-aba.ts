/**
 * ligarHeroComAba: liga o hero com a aba "Saiba mais" (classes .ds-hero-com-aba do theme.css). Para páginas de HTML
 * puro; o componente HeroComAba (React) usa a mesma função. Mesmo comportamento descrito em hero-com-aba.tsx:
 *
 * - Tela cheia (data-tela-cheia no hero): mede o que fica acima do hero (--hero-topo) para a aba cair na dobra.
 * - Celular e tablet, com data-sobe e a tampa (div.ds-hero-com-aba-tampa logo depois do hero): dois estados do cartão,
 *   na dobra ou grudado 8 px abaixo do cabeçalho. Tocar na aba da tampa, deslizar, rolar a roda do mouse ou usar as
 *   teclas de rolagem faz a passagem inteira, num movimento só (--duration-xslow, --ease-in-out; instantânea com
 *   "menos movimento"). A tampa ganha data-aberto e a aba, aria-expanded, no estado grudado; o hero ganha data-colada
 *   quando a tampa chega ao topo em que gruda.
 * - Computador: a aba do painel (a.ds-aba-saiba-mais, link de verdade com href="#id") rola suave até a seção, abaixo
 *   do cabeçalho fixo, e põe o foco nela (ligarAba; o HeroComAba faz isso pelo AbaSaibaMais).
 *
 * Recebe o hero (section.ds-hero-com-aba) ou a raiz onde procurar (padrão: o documento); devolve a função que desliga.
 */

export type OpcoesDoHeroComAba = {
  /** Contêiner com rolagem própria (demonstrações). Padrão: a janela. */
  raiz?: HTMLElement | null;
  /** id da seção que recebe o foco ao abrir ("#sobre"). Padrão: o href da aba do painel ou o elemento depois do hero. */
  alvo?: string;
  /** Altura do cabeçalho fixo, abaixo do qual o cartão gruda. "auto" (padrão): a maior entre o topo e --altura-cabecalho. */
  deslocamento?: number | "auto";
  /** Altura do que fica acima do hero na primeira tela. "auto" (padrão) mede. */
  topo?: number | "auto";
  /** Liga também a rolagem suave da aba do painel (computador). Padrão: sim. */
  ligarAba?: boolean;
  /** Avisado quando o cartão muda de estado (true: grudado). */
  aoMudar?: (aberto: boolean) => void;
};

/** Distância do dedo (px) que já conta como deslizar para cima ou para baixo. */
const LIMIAR_DO_TOQUE = 12;

/** Altura do cabeçalho fixo do site: a variável --altura-cabecalho ou o CabecalhoDoSite fixo; numa caixa, 0. */
export function alturaDoCabecalhoDoSite(caixa?: HTMLElement | null): number {
  if (caixa || typeof window === "undefined") return 0;
  const variavel = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--altura-cabecalho"));
  if (variavel > 0) return variavel;
  const cab = document.querySelector<HTMLElement>('[data-slot="cabecalho-do-site"]');
  if (cab) {
    const pos = getComputedStyle(cab).position;
    if (pos === "fixed" || pos === "sticky") return cab.getBoundingClientRect().height;
  }
  return 0;
}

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
export function secaoDeDestino(alvo: string | undefined, caixa: HTMLElement | null, hero: Element | null): HTMLElement | null {
  if (alvo && alvo.startsWith("#") && alvo.length > 1) {
    const id = alvo.slice(1);
    return caixa?.querySelector<HTMLElement>(`#${CSS.escape(id)}`) ?? document.getElementById(id);
  }
  return alvo ? null : depoisDoHero(hero);
}

function focarSecao(el: HTMLElement) {
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.classList.add("ds-alvo-de-ancora");
  el.focus({ preventScroll: true });
}

function ligarUm(hero: HTMLElement, opcoes: OpcoesDoHeroComAba): () => void {
  const { raiz = null, deslocamento = "auto", topo = "auto", ligarAba = true, aoMudar } = opcoes;
  const caixa = raiz;
  const fonte: HTMLElement | Window = caixa ?? window;
  const abaDoPainel = hero.querySelector<HTMLAnchorElement>(":scope > .ds-hero-com-aba-painel > a.ds-aba-saiba-mais");
  const alvo = opcoes.alvo ?? (abaDoPainel?.getAttribute("href")?.startsWith("#") ? abaDoPainel.getAttribute("href")! : undefined);
  const proximo = hero.nextElementSibling as HTMLElement | null;
  const tampa = hero.hasAttribute("data-sobe") && proximo?.classList.contains("ds-hero-com-aba-tampa") ? proximo : null;
  const botao = tampa?.querySelector<HTMLButtonElement>("button.ds-aba-saiba-mais") ?? null;
  const desligar: (() => void)[] = [];
  let acima = 0;

  /* Tela cheia: a aba na dobra. A altura da tela visível vem do CSS (100svh); aqui entram só a altura do que fica
     acima do hero (--hero-topo) e, numa caixa com rolagem própria, a altura da caixa (--hero-tela). */
  if (hero.hasAttribute("data-tela-cheia")) {
    const medir = () => {
      const tela = caixa ? caixa.clientHeight : window.innerHeight;
      let y = 0;
      if (typeof topo === "number") y = topo;
      else {
        // Com o cartão subindo por cima, o hero fica grudado e a posição dele na tela muda ao rolar: o começo dele na
        // página sai da tampa, que rola normalmente logo abaixo.
        const visivel = !!tampa && tampa.offsetParent !== null;
        const ref = visivel ? tampa! : hero;
        const extra = visivel ? hero.offsetHeight - tampa!.offsetHeight : 0;
        const p = (caixa
          ? ref.getBoundingClientRect().top - caixa.getBoundingClientRect().top + caixa.scrollTop
          : ref.getBoundingClientRect().top + window.scrollY) - extra;
        y = p > 0 && p < tela / 2 ? p : 0;
      }
      acima = Math.round(y);
      hero.style.setProperty("--hero-topo", `${acima}px`);
      if (caixa) hero.style.setProperty("--hero-tela", `${caixa.clientHeight}px`);
    };
    medir();
    const observador = typeof ResizeObserver !== "undefined" ? new ResizeObserver(medir) : null;
    if (caixa) observador?.observe(caixa);
    window.addEventListener("resize", medir);
    desligar.push(() => {
      observador?.disconnect();
      window.removeEventListener("resize", medir);
      hero.style.removeProperty("--hero-topo");
      hero.style.removeProperty("--hero-tela");
    });
  }

  /* Computador: a aba do painel leva à seção seguinte, abaixo do cabeçalho fixo, e põe o foco nela. */
  if (ligarAba && abaDoPainel) {
    const ir = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = secaoDeDestino(alvo, caixa, hero);
      if (!el) return;
      e.preventDefault();
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const d = typeof deslocamento === "number" ? deslocamento : alturaDoCabecalhoDoSite(caixa);
      const y = caixa
        ? el.getBoundingClientRect().top - caixa.getBoundingClientRect().top + caixa.scrollTop - d
        : el.getBoundingClientRect().top + window.scrollY - d;
      fonte.scrollTo({ top: Math.max(0, y), behavior: reduzir ? "auto" : "smooth" });
      focarSecao(el);
    };
    abaDoPainel.addEventListener("click", ir);
    desligar.push(() => abaDoPainel.removeEventListener("click", ir));
  }

  /* Celular e tablet: os dois estados do cartão. Inicial: a rolagem no começo, o hero inteiro na tela e só a aba e a
     borda do cartão na dobra. Grudado (aberto): a rolagem na posição em que a tampa gruda abaixo do cabeçalho
     (--hero-parada + --hero-folga); dali para baixo, o conteúdo rola normalmente por baixo da tampa. Entre um e outro
     nunca há arraste: tocar na aba, deslizar, rolar a roda do mouse ou usar as teclas de rolagem dispara a passagem
     inteira, num movimento só; durante ela, a rolagem da pessoa fica parada. Quando a tampa gruda, o hero passa para a
     frente das seções, recortado na faixa do cabeçalho, da folga e dos cantos (data-colada). */
  if (tampa && botao) {
    const t = tampa;
    const b = botao;
    const idDoAlvo = alvo?.startsWith("#") && alvo.length > 1 ? alvo.slice(1) : undefined;
    if (idDoAlvo && !b.hasAttribute("aria-controls")) b.setAttribute("aria-controls", idDoAlvo);
    b.setAttribute("aria-expanded", "false");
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
      const e = getComputedStyle(t);
      return e.display !== "none" && e.position === "sticky";
    };
    const naRolagem = (el: Element) => {
      const r = el.getBoundingClientRect();
      return caixa ? r.top - caixa.getBoundingClientRect().top - caixa.clientTop + caixa.scrollTop : r.top + window.scrollY;
    };
    const mudar = (aberto: boolean) => {
      abertoAgora = aberto;
      t.toggleAttribute("data-aberto", aberto);
      b.setAttribute("aria-expanded", String(aberto));
      aoMudar?.(aberto);
    };
    const atualizarParada = () => {
      const nova = typeof deslocamento === "number" ? deslocamento : Math.max(acima, alturaDoCabecalhoDoSite(caixa));
      if (nova !== parada) {
        parada = nova;
        hero.style.setProperty("--hero-parada", `${parada}px`);
        t.style.setProperty("--hero-parada", `${parada}px`);
        // Onde termina a borda do cartão grudado: um menu de âncoras fixo logo depois gruda ali, sem cobrir a aba.
        t.parentElement?.style.setProperty("--hero-cartao-topo", `${(parseFloat(getComputedStyle(t).top) || 0) + t.offsetHeight}px`);
      }
    };
    /** Rolagem com o cartão grudado: o começo natural da tampa menos o topo em que ela gruda. O começo natural sai do
     *  primeiro elemento depois dela que não gruda (um menu de âncoras fixo logo abaixo, por exemplo, pode estar
     *  grudado), menos a altura do que fica entre os dois. */
    const posicaoAberta = () => {
      atualizarParada();
      let natural = naRolagem(t);
      let entre = t.offsetHeight;
      for (let el = t.nextElementSibling as HTMLElement | null; el; el = el.nextElementSibling as HTMLElement | null) {
        const estilo = getComputedStyle(el);
        if (estilo.position !== "sticky" && estilo.position !== "fixed") {
          natural = naRolagem(el) - (parseFloat(estilo.marginTop) || 0) - entre;
          break;
        }
        if (estilo.position === "sticky") entre += el.offsetHeight + (parseFloat(estilo.marginTop) || 0) + (parseFloat(estilo.marginBottom) || 0);
      }
      const maximo = caixa ? caixa.scrollHeight - caixa.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(maximo, natural - (parseFloat(getComputedStyle(t).top) || 0)));
    };
    const focoNoCartao = () => {
      const a = document.activeElement;
      return !!a && a !== document.body && a !== caixa && !hero.contains(a);
    };
    const ver = () => {
      quadro = 0;
      let y = pos();
      if (!ativo()) {
        hero.removeAttribute("data-colada");
        if (abertoAgora) mudar(false);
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
      if (novo !== abertoAgora) mudar(novo);
      // Colada: a tampa chegou ao topo em que gruda (o topo da tela ou da caixa mais o top dela).
      const linha = (caixa ? caixa.getBoundingClientRect().top + caixa.clientTop : 0) + (parseFloat(getComputedStyle(t).top) || 0);
      hero.toggleAttribute("data-colada", t.getBoundingClientRect().top <= linha + 0.5);
    };
    function passagem(destino: number, depois?: () => void) {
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
    }
    function abrir(comFoco: boolean) {
      if (comFoco) {
        const el = secaoDeDestino(alvo, caixa, hero) ?? (t.nextElementSibling as HTMLElement | null);
        if (el) focarSecao(el);
      }
      passagem(posicaoAberta());
    }
    function fechar(comFoco: boolean) {
      if (comFoco) b.focus({ preventScroll: true });
      passagem(0);
    }
    const alternar = () => {
      if (!ativo()) return;
      const estaAberto = pararPassagem ? destinoDaPassagem > 0 : pos() >= posicaoAberta() - 0.5;
      if (estaAberto) fechar(true);
      else abrir(true);
    };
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
      const p = e.touches[0];
      const y = pos();
      const P = posicaoAberta();
      toque = { x: p.clientX, y: p.clientY, rolagem: y, modo: pararPassagem ? "feito" : y < P - 0.5 ? "inicial" : y <= P + 1 ? "topo" : "livre" };
    };
    const noToqueMove = (e: TouchEvent) => {
      if (!toque || toque.modo === "livre") return;
      const p = e.touches[0];
      const dy = toque.y - p.clientY; // > 0: o dedo sobe (abre); < 0: o dedo desce (fecha)
      const dx = toque.x - p.clientX;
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

    b.addEventListener("click", alternar);
    fonte.addEventListener("scroll", pedir, { passive: true });
    fonte.addEventListener("wheel", naRoda as EventListener, { passive: false });
    fonte.addEventListener("touchstart", noToqueInicio as EventListener, { passive: true });
    fonte.addEventListener("touchmove", noToqueMove as EventListener, { passive: false });
    fonte.addEventListener("touchend", noToqueFim, { passive: true });
    fonte.addEventListener("touchcancel", noToqueFim, { passive: true });
    fonte.addEventListener("keydown", naTecla as EventListener);
    window.addEventListener("resize", naTela);
    ver();
    desligar.push(() => {
      cancelAnimationFrame(quadro);
      pararPassagem?.();
      b.removeEventListener("click", alternar);
      fonte.removeEventListener("scroll", pedir);
      fonte.removeEventListener("wheel", naRoda as EventListener);
      fonte.removeEventListener("touchstart", noToqueInicio as EventListener);
      fonte.removeEventListener("touchmove", noToqueMove as EventListener);
      fonte.removeEventListener("touchend", noToqueFim);
      fonte.removeEventListener("touchcancel", noToqueFim);
      fonte.removeEventListener("keydown", naTecla as EventListener);
      window.removeEventListener("resize", naTela);
      hero.removeAttribute("data-colada");
      hero.style.removeProperty("--hero-parada");
      t.style.removeProperty("--hero-parada");
      t.parentElement?.style.removeProperty("--hero-cartao-topo");
    });
  }

  return () => desligar.forEach((f) => f());
}

export function ligarHeroComAba(raiz: ParentNode | HTMLElement = document, opcoes: OpcoesDoHeroComAba = {}): () => void {
  const herois =
    raiz instanceof HTMLElement && raiz.matches(".ds-hero-com-aba")
      ? [raiz]
      : Array.from(raiz.querySelectorAll<HTMLElement>(".ds-hero-com-aba"));
  const desligar: (() => void)[] = [];
  for (const hero of herois) {
    if (hero.dataset.ligado === "sim") continue;
    hero.dataset.ligado = "sim";
    const d = ligarUm(hero, opcoes);
    desligar.push(() => { d(); delete hero.dataset.ligado; });
  }
  return () => desligar.forEach((f) => f());
}
