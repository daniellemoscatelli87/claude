/**
 * ligarLuzDoCursor (a luz que segue o cursor, em páginas de HTML puro)
 *
 * O pequeno script da luz que segue o cursor (30/11/2026, card com luz). O desenho fica todo no CSS (theme.css, bloco
 * "@ds-css-puro:card-com-luz": classes .ds-com-luz e .ds-luz-cursor); este arquivo só conta ao card onde o mouse está,
 * pelas variáveis --ds-luz-x e --ds-luz-y. Sem React: as páginas em HTML puro importam daqui, e o LuzDoCursor (React,
 * ui/luz-do-cursor.tsx) usa as mesmas funções.
 *
 * Só segue o mouse (ou a caneta) numa tela com mouse e sem "menos movimento": no toque não há luz, e com "menos
 * movimento" a luz aparece parada, vinda do alto do card.
 *
 * Uso numa página de HTML puro:
 *   import { ligarLuzDoCursor } from ".../ui/ligar-luz-do-cursor";
 *   ligarLuzDoCursor();            // todos os .ds-com-luz da página
 *   ligarLuzDoCursor(secao);       // só os de dentro de um elemento; devolve a função que desliga
 */

/** A luz pode seguir o cursor: tela com mouse e sem "menos movimento". */
export function podeSeguirOCursor(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Leva a luz do card até o ponto (clientX, clientY) da tela. */
export function moverLuzDoCursor(card: HTMLElement, clientX: number, clientY: number): void {
  const r = card.getBoundingClientRect();
  card.style.setProperty("--ds-luz-x", `${Math.round(clientX - r.left)}px`);
  card.style.setProperty("--ds-luz-y", `${Math.round(clientY - r.top)}px`);
}

/** Trata um pointermove no card: só mouse ou caneta, e só quando a luz pode seguir o cursor. */
export function aoMoverOCursor(evento: Pick<PointerEvent, "pointerType" | "clientX" | "clientY" | "currentTarget">): void {
  if (evento.pointerType === "touch" || !podeSeguirOCursor()) return;
  const card = evento.currentTarget as HTMLElement | null;
  if (card) moverLuzDoCursor(card, evento.clientX, evento.clientY);
}

/** Liga a luz em todos os cards .ds-com-luz de dentro de `raiz` (a página toda, se não for passada). Devolve a função
 *  que desliga. */
export function ligarLuzDoCursor(raiz: ParentNode = document): () => void {
  const cards = Array.from(raiz.querySelectorAll<HTMLElement>(".ds-com-luz"));
  const ouvinte = (e: Event) => aoMoverOCursor(e as PointerEvent);
  cards.forEach((card) => card.addEventListener("pointermove", ouvinte, { passive: true }));
  return () => cards.forEach((card) => card.removeEventListener("pointermove", ouvinte));
}
