import * as React from "react";
import { cn } from "./utils";

/**
 * Etiquetas: os tipos
 *
 * "A gente não vai levar por exemplo tag do Hero, a gente vai levar tipos ... e explicar em que situações eles são
 * usados, ou seja criando um modelo a ser replicado." Cada tipo tem um papel só, o mesmo desenho em qualquer página e
 * a mesma API nos dois design systems (Dani Moscatelli e FindLook):
 *
 * - EtiquetaComMarcador: a etiqueta de abertura do topo de uma página (hero, uma por página) e o destaque sobre a foto
 *   de um card ("Mais recente", uma por card, sempre no tamanho do celular). Fundo branco, borda graphite-200, sombra
 *   pequena, texto graphite-700 em negrito e caixa alta, e um marcador antes do texto: o ponto de 8 px na cor da marca
 *   (padrão, parado, nunca pisca) ou um ícone Lucide. variante="contorno": só borda clara e texto, para fundo escuro.
 *   Substitui o antigo selo de destaque e o Selo (tag do hero).
 * - EtiquetaDeSecao: acima do título de uma seção, uma por seção, sem ponto e sem clique. Fundo e borda no tom claro
 *   da marca, texto --primary-text, caixa alta. Substitui o SeloSecao.
 * - EtiquetaDeTema: a área, o segmento ou o assunto de um item ("Pesquisa", "Varejo e comércio"), várias por item.
 *   Cinza, sem ponto, como escrito (sem caixa alta), não clicável; para filtrar, use o ChipFiltravel.
 *
 * Os outros dois tipos da família têm componente próprio: PilulaDeDestaque (credenciais e prova social) e
 * ChipDeEstado (o estado de um item, sempre com ícone). Contadores ficam no Badge.
 *
 * Tamanhos: celular primeiro; o de computador vale a partir de 640 px (o corte do celular no DS).
 *   com marcador  P 24 px · 11 px · 0,14em · 8 px de respiro · ponto de 6 px
 *                 M 28 px · 11 px · 0,18em · 12 px de respiro (o do celular)
 *                 G 32 px · 12 px · 0,2em · 16 px (o do computador)
 *   de seção      celular 25 px · 11 px · 0,18em · 12 px de respiro   computador 30 px · 12 px · 0,2em · 16 px
 *   de tema       24 px · 12 px · 8 px de respiro (um tamanho só)
 *
 * Uma fonte só do desenho: as classes .ds-etiqueta-marcador, .ds-etiqueta-secao e .ds-etiqueta-tema do theme.css
 * (bloco "@ds-css-puro"); as páginas em HTML puro usam as mesmas classes (HTML pronto em htmlDaEtiqueta…).
 */

export type TamanhoDaEtiqueta = "auto" | "auto-p" | "p" | "m" | "g" | "pequena";

/** A classe de cada tamanho (o padrão, "auto", não precisa de classe). */
function classeDoTamanho(tamanho: TamanhoDaEtiqueta) {
  return tamanho === "auto" ? null : `ds-etiqueta-marcador--${tamanho === "pequena" ? "m" : tamanho}`;
}

export type EtiquetaComMarcadorProps = React.ComponentProps<"span"> & {
  /**
   * O que vem antes do texto: "ponto" (padrão, 8 px na cor da marca, parado) ou um ícone Lucide (marcador={<MapPin />}),
   * 14 px na cor da marca. Um marcador só, nunca os dois.
   */
  marcador?: "ponto" | React.ReactElement;
  /** "clara" (padrão): fundo branco com borda e sombra. "contorno": só borda clara e texto, para fundo escuro. */
  variante?: "clara" | "contorno";
  /**
   * Três tamanhos fixos e dois que mudam com a tela:
   * - "p": 24 px, para cabeçalhos compactos (o de uma janela, no celular);
   * - "m": 28 px, para o destaque sobre a foto de um card ("pequena" é o nome antigo do mesmo tamanho);
   * - "g": 32 px;
   * - "auto" (padrão): M no celular e G a partir de 640 px (a etiqueta de abertura de uma página);
   * - "auto-p": P no celular e M a partir de 640 px (a etiqueta do cabeçalho de uma janela).
   */
  tamanho?: TamanhoDaEtiqueta;
};

function EtiquetaComMarcador({ marcador = "ponto", variante = "clara", tamanho = "auto", className, children, ...props }: EtiquetaComMarcadorProps) {
  return (
    <span
      data-slot="etiqueta-com-marcador"
      data-variante={variante}
      className={cn(
        "ds-etiqueta-marcador",
        variante === "contorno" && "ds-etiqueta-marcador--contorno",
        classeDoTamanho(tamanho),
        className,
      )}
      {...props}
    >
      {marcador === "ponto" ? (
        <span aria-hidden="true" className="ds-etiqueta-marcador__ponto" />
      ) : (
        React.cloneElement(marcador as React.ReactElement<{ className?: string; "aria-hidden"?: boolean | "true"; focusable?: string }>, {
          className: cn("ds-etiqueta-marcador__icone", (marcador as React.ReactElement<{ className?: string }>).props.className),
          "aria-hidden": "true",
          focusable: "false",
        })
      )}
      <span className="ds-etiqueta__texto">{children}</span>
    </span>
  );
}

export type EtiquetaDeSecaoProps = React.ComponentProps<"span">;

/** A etiqueta acima do título de uma seção: uma por seção, sem ponto, sem ícone e sem clique. */
function EtiquetaDeSecao({ className, children, ...props }: EtiquetaDeSecaoProps) {
  return (
    <span data-slot="etiqueta-de-secao" className={cn("ds-etiqueta-secao", className)} {...props}>
      <span className="ds-etiqueta__texto">{children}</span>
    </span>
  );
}

export type EtiquetaDeTemaProps = React.ComponentProps<"li">;

/**
 * Um tema (área, segmento, assunto). É um item de lista (<li>): use dentro do GrupoDeEtiquetasDeTema. Para um tema
 * sozinho no meio de um texto, use a classe .ds-etiqueta-tema num <span>.
 */
function EtiquetaDeTema({ className, ...props }: EtiquetaDeTemaProps) {
  return <li data-slot="etiqueta-de-tema" className={cn("ds-etiqueta-tema", className)} {...props} />;
}

export type GrupoDeEtiquetasDeTemaProps = React.ComponentProps<"ul">;

/** A lista dos temas de um item (<ul>), quebrando de linha com 8 px entre eles. Dê um aria-label ("Temas", "Áreas"). */
function GrupoDeEtiquetasDeTema({ className, ...props }: GrupoDeEtiquetasDeTemaProps) {
  return <ul data-slot="grupo-de-etiquetas-de-tema" className={cn("ds-grupo-etiquetas-tema", className)} {...props} />;
}

const escapar = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const iconeHtml = (svg: string, classe: string) =>
  svg.replace(/<svg\b/, `<svg class="${classe}" aria-hidden="true" focusable="false"`).replace(/\s(width|height)="[^"]*"/g, "");

/**
 * A mesma etiqueta com marcador em HTML puro (páginas sem React). `svgDoIcone` é o <svg> de um ícone Lucide, copiado da
 * biblioteca de ícones do DS, sem width/height; sem ele, vai o ponto.
 */
export function htmlDaEtiquetaComMarcador({ texto, svgDoIcone, variante = "clara", tamanho = "auto" }: { texto: string; svgDoIcone?: string; variante?: "clara" | "contorno"; tamanho?: TamanhoDaEtiqueta }) {
  const classes = ["ds-etiqueta-marcador", variante === "contorno" && "ds-etiqueta-marcador--contorno", classeDoTamanho(tamanho)].filter(Boolean).join(" ");
  const marcador = svgDoIcone ? iconeHtml(svgDoIcone, "ds-etiqueta-marcador__icone") : '<span class="ds-etiqueta-marcador__ponto" aria-hidden="true"></span>';
  return `<span class="${classes}">${marcador}<span class="ds-etiqueta__texto">${escapar(texto)}</span></span>`;
}

/** A etiqueta de seção em HTML puro. */
export function htmlDaEtiquetaDeSecao(texto: string) {
  return `<span class="ds-etiqueta-secao"><span class="ds-etiqueta__texto">${escapar(texto)}</span></span>`;
}

/** Os temas de um item em HTML puro (lista). */
export function htmlDasEtiquetasDeTema(temas: string[], rotulo = "Temas") {
  return `<ul class="ds-grupo-etiquetas-tema" aria-label="${escapar(rotulo)}">${temas.map(t => `<li class="ds-etiqueta-tema">${escapar(t)}</li>`).join("")}</ul>`;
}

export { EtiquetaComMarcador, EtiquetaDeSecao, EtiquetaDeTema, GrupoDeEtiquetasDeTema };
