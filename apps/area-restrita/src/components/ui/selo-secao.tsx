import * as React from "react";
import { EtiquetaDeSecao } from "./etiqueta";

/**
 * SeloSecao (selo de seção): OBSOLETO desde 29/11/2026. Use a EtiquetaDeSecao (ui/etiqueta.tsx).
 *
 * Decisão da dona do produto (29/11/2026): a etiqueta de seção tem um desenho só, o de "PROVA SOCIAL &
 * RECONHECIMENTO" da página inicial, em dois tamanhos (25 px no celular, 30 px a partir de 640 px), sem ponto e sem
 * ícone. O SeloSecao continua existindo só para quem já o usa não quebrar: ele desenha a EtiquetaDeSecao.
 * - icon deixa de aparecer (o tipo não tem ícone);
 * - size deixa de mudar o tamanho: o tamanho segue a largura da tela.
 */
type SeloSecaoProps = React.ComponentProps<"span"> & {
  /** Obsoleto: a etiqueta de seção não tem ícone. */
  icon?: React.ReactNode;
  /** Obsoleto: o tamanho segue a largura da tela. */
  size?: "md" | "sm";
};

function SeloSecao({ icon: _icon, size: _size, ...props }: SeloSecaoProps) {
  return <EtiquetaDeSecao data-obsoleto="selo-secao" {...props} />;
}

export { SeloSecao };
