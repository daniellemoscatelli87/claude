import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import type { ReactNode } from "react";

/* O tailwind-merge precisa conhecer os tokens de tamanho de texto do DS (text-body, text-caption etc.); sem isso, ele os
   confundiria com cores (text-primary) e jogaria um deles fora ao juntar as classes. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display-xl", "display-lg", "display-md", "h1", "h2", "h3", "h4", "subtitle-lg", "subtitle", "body-lg", "body", "body-sm", "button", "label", "caption"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Sem viúvas: uma linha nunca termina com uma palavra curta solta (artigo, preposição, conjunção ou pronome curto,
 * como "e", "a", "o", "ou", "de", "no", "para", "com"). A palavra curta fica presa à palavra seguinte por um espaço
 * que não quebra (U+00A0), e as duas mudam de linha juntas: "Não foi possível importar a planilha" nunca quebra em
 * "importar a / planilha".
 *
 * Fica em utils.ts para chegar a todo produto que usa qualquer componente do DS; ui/sem-viuvas.ts reexporta.
 * - semViuvas(texto): devolve o texto com os espaços depois das palavras curtas trocados pelo espaço que não quebra.
 * - semViuvasNos(conteudo): o mesmo para o conteúdo de um componente (texto, número ou lista de textos); elementos
 *   (links, negrito) passam sem mudança.
 * Os componentes de texto do DS (títulos, descrições, alertas, molduras) já aplicam a regra. Em texto escrito à mão
 * fora deles, use semViuvas. Vale para português e inglês (artigos, preposições e conjunções).
 */
const CURTAS = [
  // português
  "a", "à", "ao", "aos", "as", "às", "o", "os", "e", "ou", "de", "da", "das", "do", "dos", "em", "na", "nas", "no",
  "nos", "num", "numa", "um", "uma", "uns", "umas", "para", "pra", "por", "pela", "pelas", "pelo", "pelos", "com",
  "sem", "se", "que", "até", "sob", "nem", "mas",
  // inglês
  "an", "the", "of", "to", "in", "on", "at", "by", "for", "and", "or", "nor", "but", "with", "as", "if", "into",
  "from",
];

const PADRAO = new RegExp(`(?<=^|[\\s(“"'‘«—–])(${CURTAS.join("|")})[ \\t]+(?=\\S)`, "giu");

export function semViuvas(texto: string): string {
  if (!texto || texto.indexOf(" ") === -1) return texto;
  return texto.replace(PADRAO, "$1\u00A0");
}

export function semViuvasNos(conteudo: ReactNode): ReactNode {
  if (typeof conteudo === "string") return semViuvas(conteudo);
  if (Array.isArray(conteudo)) return conteudo.map((c) => (typeof c === "string" ? semViuvas(c) : c));
  return conteudo;
}
