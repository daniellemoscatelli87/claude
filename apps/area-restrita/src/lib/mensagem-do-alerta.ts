/**
 * Mensagem do alerta (padrão do design system: Feedback › Alertas › Mensagem do alerta).
 *
 * Todo alerta tem duas partes: um TÍTULO curto, em negrito, que diz o que aconteceu, e uma DESCRIÇÃO em peso
 * regular, que diz o que a pessoa pode fazer. Exemplo: "Sem conexão com o servidor" + "Confira sua internet e tente
 * novamente."
 *
 * As mensagens da área restrita são escritas assim: a primeira frase é o que aconteceu e o resto é o que fazer
 * ("Sem conexão com o servidor. Confira sua internet e tente novamente."). Esta função separa as duas partes: o
 * título fica sem o ponto final. Uma frase só vira só o título (exceção do DS: quando não há nada a fazer, a
 * descrição inventaria conteúdo). Uma frase só termina numa pausa seguida de letra maiúscula ou número, então
 * "Ex.: Ateliê" e "R$ 9,99" não quebram a mensagem.
 */
export type PartesDaMensagem = { titulo: string; descricao?: string };

const FIM_DA_PRIMEIRA_FRASE = /([.!?…])\s+(?=["“(]?[A-ZÀ-ÖØ-Þ0-9])/u;

export function partesDaMensagem(texto: string): PartesDaMensagem {
  const limpo = texto.trim().replace(/\s+/g, " ");
  const fim = FIM_DA_PRIMEIRA_FRASE.exec(limpo);
  if (!fim) return { titulo: limpo.replace(/\.$/, "") };
  const titulo = limpo.slice(0, fim.index + (fim[1] === "." ? 0 : 1));
  const descricao = limpo.slice(fim.index + fim[0].length);
  return { titulo, descricao };
}
