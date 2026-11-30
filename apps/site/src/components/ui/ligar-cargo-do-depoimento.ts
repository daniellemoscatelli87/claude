/**
 * ligarCargoDoDepoimento (o cargo cortado do CardDeDepoimento, em páginas de HTML puro)
 *
 * O cargo da pessoa no CardDeDepoimento ocupa no máximo uma linha, com reticências (theme.css, bloco "@ds-css-puro",
 * .ds-card-depoimento__cargo). Quando ele não cabe, o texto inteiro aparece na dica curta do DS: este script põe
 * data-ds-dica (o balão do padrão de tooltips) e tabindex="0" (para abrir pelo teclado e pelo toque) só nos cargos
 * cortados, e tira os dois quando o cargo volta a caber (a largura da tela mudou). O texto inteiro continua no HTML,
 * então os leitores de tela leem o cargo completo de qualquer jeito. O CardDeDepoimento (React) usa cargoCortado()
 * daqui e a Dica do DS.
 *
 * Uso numa página de HTML puro:
 *   import { ligarCargoDoDepoimento } from ".../ui/ligar-cargo-do-depoimento";
 *   ligarCargoDoDepoimento();          // todos os cards de depoimento da página
 *   ligarCargoDoDepoimento(secao);     // só os de dentro de um elemento; devolve a função que desliga
 */

/** O texto do elemento passa da largura dele (as reticências estão aparecendo)? */
export function cargoCortado(el: HTMLElement): boolean {
  return el.scrollWidth - el.clientWidth > 1;
}

/** Põe ou tira a dica e o foco de um cargo, conforme ele esteja cortado ou não. */
export function marcarCargoDoDepoimento(el: HTMLElement): void {
  const texto = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  if (texto && cargoCortado(el)) {
    el.setAttribute("data-ds-dica", texto);
    el.tabIndex = 0;
  } else {
    el.removeAttribute("data-ds-dica");
    el.removeAttribute("tabindex");
  }
}

/** Liga a dica nos cargos dos cards de depoimento de dentro de `raiz` (a página toda, se não for passada). Mede de novo
 *  quando a largura do cargo muda e quando as fontes terminam de carregar. Devolve a função que desliga. */
export function ligarCargoDoDepoimento(raiz: ParentNode = document): () => void {
  const cargos = Array.from(raiz.querySelectorAll<HTMLElement>(".ds-card-depoimento__cargo"));
  const medirTodos = () => cargos.forEach(marcarCargoDoDepoimento);
  const observador = typeof ResizeObserver === "undefined" ? null : new ResizeObserver((entradas) => entradas.forEach((e) => marcarCargoDoDepoimento(e.target as HTMLElement)));
  cargos.forEach((el) => { marcarCargoDoDepoimento(el); observador?.observe(el); });
  let ligado = true;
  if (typeof document !== "undefined" && document.fonts?.ready) document.fonts.ready.then(() => { if (ligado) medirTodos(); });
  return () => { ligado = false; observador?.disconnect(); };
}
