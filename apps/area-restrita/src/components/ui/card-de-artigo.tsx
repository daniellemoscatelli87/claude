import * as React from "react";
import { CardDePublicacao, htmlDoCardDePublicacao, type CardDePublicacaoProps } from "./card-de-publicacao";

/**
 * CardDeArtigo (artigo, insight ou notícia)
 *
 * É o CardDePublicacao (ui/card-de-publicacao.tsx), o card de publicação do DS, com o mesmo convite
 * "Visualizar". Mesmas props de antes (titulo, href, resumo, imagem, alt, categoria, data, tempoDeLeitura, selo,
 * formato, novaAba, nivel, textos, className). O tempo de leitura fica à esquerda e "Visualizar →" à direita da linha
 * da ação, depois do divisor (regra da ação nos cards). Precisa do bloco "@ds-css-puro:cards-acao" do theme.css.
 */
export type CardDeArtigoProps = CardDePublicacaoProps;

function CardDeArtigo({ textos, ...props }: CardDeArtigoProps) {
  return <CardDePublicacao {...props} textos={{ ler: "Visualizar", ...textos }} />;
}

/** HTML puro do CardDeArtigo (o CardDePublicacao, com "Visualizar"). */
function htmlDoCardDeArtigo({ textos, ...props }: Parameters<typeof htmlDoCardDePublicacao>[0]) {
  return htmlDoCardDePublicacao({ ...props, textos: { ler: "Visualizar", ...textos } });
}

export { CardDeArtigo, htmlDoCardDeArtigo };
