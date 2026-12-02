"use client";

import * as React from "react";
import { AvisoDoWhatsApp } from "./botao-whatsapp";

/**
 * AvisoProjeto (aviso flutuante "Tem um projeto?"): mantido só para quem já importava.
 *
 * @deprecated Use AvisoDoWhatsApp (ui/botao-whatsapp.tsx), igual nos dois DS. O aviso é o balão do padrão de balões, sempre à esquerda do botão do
 * WhatsApp. Este atalho monta o AvisoDoWhatsApp com os textos do site; `posicao` deixou de existir ("ao-lado" vira
 * `compacto`, o desenho do celular; "acima" e "auto" abrem à esquerda, como o resto).
 */

export type AvisoProjetoProps = {
  titulo?: string;
  texto?: string;
  /** @deprecated o nome do link agora começa pelo texto visível (AvisoDoWhatsApp: destino). Ignorado. */
  rotuloAcao?: string;
  rotuloFechar?: string;
  href?: string;
  onAcao?: () => void;
  onFechar?: () => void;
  /** @deprecated o aviso sempre abre à esquerda do botão. */
  posicao?: "auto" | "acima" | "ao-lado";
  fixo?: boolean;
  lembrarFechado?: boolean;
  animar?: boolean;
  className?: string;
};

function AvisoProjeto({
  titulo = "Tem um projeto?",
  texto = "Vamos conversar sobre ele.",
  rotuloAcao: _rotuloAcao,
  posicao,
  ...props
}: AvisoProjetoProps) {
  return (
    <AvisoDoWhatsApp
      titulo={titulo}
      texto={texto}
      chaveDaSessao="cta-contato-fechado"
      compacto={posicao === "ao-lado"}
      {...props}
    />
  );
}

export { AvisoProjeto };
