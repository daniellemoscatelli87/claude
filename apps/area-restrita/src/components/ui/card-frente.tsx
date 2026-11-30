"use client";

import * as React from "react";
import { EtiquetaDeTema, GrupoDeEtiquetasDeTema, htmlDasEtiquetasDeTema } from "./etiqueta";
import { LuzDoCursor, useLuzDoCursor } from "./luz-do-cursor";
import { cn } from "./utils";

/**
 * CardDeFrente e GradeDeFrentes (card com luz: frentes de atuação, serviços, eixos de um programa)
 *
 * O card da seção "Escopo de atuação" do Projeto Piloto do site Dani Moscatelli, padrão dos dois DS desde 30/11/2026
 * (decisão da dona do produto: "Opção A.. torne padrão no DS esse modelo de card tanto para dark quanto light mode em
 * ambos os DS"). Ícone na base, título, subtítulo na cor da marca, texto e, depois de um divisor, as etiquetas de tema
 * (EtiquetaDeTema). Opcionais: o número grande no canto e a barra que cresce no topo.
 *
 * Hover (só com mouse): a luz suave na cor da marca segue o cursor por dentro do card e o contorno acende de leve
 * (LuzDoCursor: --primary a 8% no claro e a 22% no escuro; contorno --primary-text a 35%); o card sobe 6 px com a
 * sombra --shadow-xl; o ícone dá um pequeno balanço; o número ganha a cor de destaque e a barra cresce. No claro, a
 * base do ícone fica cheia na cor da marca; no escuro, o ícone continua no vidro (o card não é clicável: decisão de
 * 19/11/2026). No toque, nada disso. Com "menos movimento": sem subir, sem balanço, e a luz fica parada.
 *
 * Uma fonte só do desenho: as classes .ds-card-frente, .ds-com-luz, .ds-luz-cursor e .ds-grade-frentes do theme.css
 * (bloco "@ds-css-puro:card-com-luz"). Este componente só monta o HTML com elas; as páginas em HTML puro usam as mesmas
 * classes (htmlDoCardDeFrente monta o HTML) e ligam a luz com ligarLuzDoCursor() (ui/ligar-luz-do-cursor.ts).
 *
 * tom — "auto" (padrão): segue o tema de onde o card está (card branco no claro; vidro claro dentro de .dark, a página
 *       ou só uma seção). "escuro": sempre o vidro do tema escuro (põe a classe dark no próprio card), para uma seção
 *       escura numa página clara.
 *
 * Dentro de um SurgirAoRolar escalonado, o ícone "salta" e as etiquetas entram em cascata depois do card.
 *
 * GradeDeFrentes: 1 coluna até 767 px, um card embaixo do outro (sem rolagem lateral: regra do DS de 27/11/2026),
 * 2 colunas a partir de 768 px e 3 a partir de 1024 px. Cards lado a lado sempre com a mesma altura.
 */

export type CardDeFrenteProps = Omit<React.ComponentProps<"article">, "children"> & {
  /** Número decorativo ("01"), lido só visualmente. Aparece com mostrarNumero. */
  numero?: string;
  /** Ícone (Lucide ou SVG de traço 2), decorativo. */
  icone: React.ReactNode;
  titulo: string;
  subtitulo: string;
  descricao: string;
  /** Temas curtos (1 ou 2 palavras), em EtiquetaDeTema. Vazio: sem temas e sem divisor. */
  temas?: string[];
  /** Nome da lista de temas para leitores de tela (padrão "Temas"). */
  rotuloTemas?: string;
  /** "auto" (padrão): segue o tema; "escuro": sempre o vidro do tema escuro. */
  tom?: "auto" | "escuro";
  mostrarNumero?: boolean;
  /** Barra na cor da marca que cresce no topo no hover. */
  barra?: boolean;
  nivelTitulo?: "h2" | "h3" | "h4";
};

function CardDeFrente({
  numero,
  icone,
  titulo,
  subtitulo,
  descricao,
  temas = [],
  rotuloTemas = "Temas",
  tom = "auto",
  mostrarNumero = false,
  barra = false,
  nivelTitulo: Titulo = "h3",
  className,
  onPointerMove,
  ...props
}: CardDeFrenteProps) {
  const id = React.useId();
  const luz = useLuzDoCursor<HTMLElement>(onPointerMove as React.PointerEventHandler<HTMLElement> | undefined);
  return (
    <article
      data-slot="card-frente"
      aria-labelledby={id}
      {...props}
      onPointerMove={luz.onPointerMove}
      className={cn("ds-card-frente", luz.className, tom === "escuro" && "dark", className)}
    >
      <LuzDoCursor />
      {barra && <span aria-hidden className="ds-card-frente__barra" />}
      {mostrarNumero && numero && <span aria-hidden className="ds-card-frente__numero">{numero}</span>}
      <div className="ds-card-frente__corpo">
        <span aria-hidden className="ds-card-frente__icone">{icone}</span>
        <Titulo id={id} className="ds-card-frente__titulo">{titulo}</Titulo>
        <p className="ds-card-frente__subtitulo">{subtitulo}</p>
        <p className="ds-card-frente__texto">{descricao}</p>
      </div>
      {temas.length > 0 && (
        <div className="ds-card-frente__temas">
          <GrupoDeEtiquetasDeTema aria-label={rotuloTemas}>
            {temas.map((tema, j) => (
              <EtiquetaDeTema key={tema} style={{ "--ds-tema-i": j } as React.CSSProperties}>{tema}</EtiquetaDeTema>
            ))}
          </GrupoDeEtiquetasDeTema>
        </div>
      )}
    </article>
  );
}

export type GradeDeFrentesProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Nome da região, para leitores de tela. */
  rotulo?: string;
};

/** Grade de 3/2 colunas; no celular, um card por linha. Para a entrada em cascata do site:
 *  <SurgirAoRolar as={GradeDeFrentes} escalonar>…cards…</SurgirAoRolar>. */
const GradeDeFrentes = React.forwardRef<HTMLDivElement, GradeDeFrentesProps>(function GradeDeFrentes(
  { rotulo = "Frentes de atuação", className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} role="region" aria-label={rotulo} data-slot="grade-frentes" className={cn("ds-grade-frentes", className)} {...props}>
      {children}
    </div>
  );
});

function escapar(texto: string) {
  return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** HTML do card para páginas em HTML puro (as mesmas classes do componente). `svgDoIcone`: o <svg> do ícone, com
 *  aria-hidden. Depois de pôr os cards na página, chame ligarLuzDoCursor() (ui/ligar-luz-do-cursor.ts). */
export function htmlDoCardDeFrente({
  id,
  svgDoIcone,
  titulo,
  subtitulo,
  descricao,
  temas = [],
  rotuloTemas = "Temas",
  numero,
  barra = false,
  nivelTitulo = "h3",
}: {
  id: string;
  svgDoIcone: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  temas?: string[];
  rotuloTemas?: string;
  numero?: string;
  barra?: boolean;
  nivelTitulo?: "h2" | "h3" | "h4";
}) {
  return [
    `<article class="ds-card-frente ds-com-luz" aria-labelledby="${escapar(id)}">`,
    `  <span class="ds-luz-cursor" aria-hidden="true"></span>`,
    ...(barra ? [`  <span class="ds-card-frente__barra" aria-hidden="true"></span>`] : []),
    ...(numero ? [`  <span class="ds-card-frente__numero" aria-hidden="true">${escapar(numero)}</span>`] : []),
    `  <div class="ds-card-frente__corpo">`,
    `    <span class="ds-card-frente__icone" aria-hidden="true">${svgDoIcone}</span>`,
    `    <${nivelTitulo} class="ds-card-frente__titulo" id="${escapar(id)}">${escapar(titulo)}</${nivelTitulo}>`,
    `    <p class="ds-card-frente__subtitulo">${escapar(subtitulo)}</p>`,
    `    <p class="ds-card-frente__texto">${escapar(descricao)}</p>`,
    `  </div>`,
    ...(temas.length ? [`  <div class="ds-card-frente__temas">${htmlDasEtiquetasDeTema(temas, rotuloTemas)}</div>`] : []),
    `</article>`,
  ].join("\n");
}

export { CardDeFrente, GradeDeFrentes };
