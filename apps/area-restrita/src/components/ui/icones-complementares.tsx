/**
 * Ícones complementares do design system
 *
 * Sinais simples que a Lucide instalada não tem sozinhos, desenhados no mesmo traço dela (grade de 24, pontas e
 * cantos redondos) e com a mesma API dos ícones da Lucide (size, strokeWidth, className…).
 *
 * - ExclamationMark: o ponto de exclamação sozinho, sem o círculo em volta. É o sinal de "precisa de atenção": use-o
 *   onde a etapa, o item ou o aviso tem algo a corrigir, sempre com a cor de erro e um texto que diga o que fazer. Os
 *   traços são os de dentro do CircleAlert da Lucide, mais longos para ocupar a altura do ícone. Use strokeWidth={3}:
 *   por ser um traço só, com o traço comum ele fica mais leve que os outros ícones ao lado.
 *
 * Traço e grade: os da Lucide (lucide-react, licença ISC, https://lucide.dev/license).
 */
import { createLucideIcon } from "lucide-react";

export const ExclamationMark = createLucideIcon("exclamation-mark", [
  ["line", { x1: "12", x2: "12", y1: "4", y2: "14", key: "ds-exclamacao-traco" }],
  ["line", { x1: "12", x2: "12.01", y1: "20", y2: "20", key: "ds-exclamacao-ponto" }],
] as any);

/** Nomes dos ícones complementares, em ordem alfabética. */
export const nomesIconesComplementares = ["ExclamationMark"] as const;
