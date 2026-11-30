"use client";

import * as React from "react";
import { aoMoverOCursor } from "./ligar-luz-do-cursor";
import { cn } from "./utils";

/**
 * LuzDoCursor (a luz suave que segue o cursor dentro de um card)
 *
 * Decisão da dona do produto, 30/11/2026 ("Opção A.. torne padrão no DS esse modelo de card tanto para dark quanto
 * light mode em ambos os DS"): no hover, um brilho suave na cor da marca acompanha o mouse por dentro do card e o
 * contorno acende de leve. Tema claro: --primary a 8% sobre o card branco; tema escuro: --primary a 22%. Contorno:
 * --primary-text a 35%. É a mesma luz do CardDeFrente, para qualquer outro card usar.
 *
 * Uma fonte só do desenho: as classes .ds-com-luz (no card) e .ds-luz-cursor (a luz), do theme.css (bloco
 * "@ds-css-puro:card-com-luz"). Este arquivo só monta a luz e liga o movimento:
 *   - LuzDoCursor: a camada da luz (decorativa, aria-hidden), primeiro filho do card;
 *   - useLuzDoCursor(): as props do card (a classe ds-com-luz e o onPointerMove que leva a luz até o mouse).
 * O conteúdo do card fica acima da luz com position: relative (o CardDeFrente já faz isso).
 *
 * Só com mouse: no toque não há luz nem contorno aceso. Com "menos movimento", a luz não segue o cursor: aparece
 * parada, vinda do alto do card. Foco pelo teclado num link dentro do card também acende a luz, parada.
 * Contraste: confira os textos do card com a luz no ponto mais forte (≥ 4,5:1); nos cards do DS foi medido.
 */

export type LuzDoCursorProps = React.HTMLAttributes<HTMLSpanElement>;

function LuzDoCursor({ className, ...props }: LuzDoCursorProps) {
  return <span aria-hidden data-slot="luz-do-cursor" className={cn("ds-luz-cursor", className)} {...props} />;
}

/** Props do card que recebe a luz: a classe ds-com-luz e o onPointerMove. Passe o seu onPointerMove para somar. */
function useLuzDoCursor<T extends HTMLElement = HTMLElement>(onPointerMove?: React.PointerEventHandler<T>) {
  const aoMover = React.useCallback(
    (e: React.PointerEvent<T>) => {
      aoMoverOCursor(e);
      onPointerMove?.(e);
    },
    [onPointerMove],
  );
  return { className: "ds-com-luz", onPointerMove: aoMover };
}

export { LuzDoCursor, useLuzDoCursor };
