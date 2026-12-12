/**
 * Sem viúvas: uma linha nunca termina com uma palavra curta solta (artigo, preposição, conjunção ou pronome curto,
 * como "e", "a", "o", "ou", "de", "no", "para", "com"). A palavra curta fica presa à palavra seguinte por um espaço
 * que não quebra (U+00A0), e as duas mudam de linha juntas: "Não foi possível importar a planilha" nunca quebra em
 * "importar a / planilha".
 *
 * - semViuvas(texto): devolve o texto com os espaços depois das palavras curtas trocados pelo espaço que não quebra.
 * - semViuvasNos(conteudo): o mesmo para o conteúdo de um componente (texto, número ou lista de textos); elementos
 *   (links, negrito) passam sem mudança.
 * Os componentes de texto do DS (títulos, descrições, alertas, molduras) já aplicam a regra. Em texto escrito à mão
 * fora deles, use semViuvas. Vale para português e inglês (artigos, preposições e conjunções).
 */
export { semViuvas, semViuvasNos } from "./utils";
