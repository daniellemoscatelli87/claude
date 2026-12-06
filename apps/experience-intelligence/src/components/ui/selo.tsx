import * as React from "react";
import { EtiquetaComMarcador } from "./etiqueta";

/**
 * Selo (tag do hero): OBSOLETO. Use a EtiquetaComMarcador (ui/etiqueta.tsx).
 *
 * As etiquetas são tipos com um desenho só: todas as etiquetas do hero têm o mesmo tamanho de texto, a mesma altura
 * e a mesma cor. O Selo continua existindo só para quem já o usa
 * não quebrar: ele desenha a EtiquetaComMarcador, com o mesmo tamanho, cor e altura.
 * - dot e icon viram o marcador (o ponto ou o ícone); dot={false} sem ícone continua com o ponto, porque o tipo sempre
 *   tem marcador;
 * - size="sm" vira tamanho="pequena" (sempre 28 px); "md" vira o tamanho automático (28 px no celular, 32 px a partir
 *   de 640 px);
 * - tone deixa de mudar a cor: o texto do tipo é sempre graphite-700.
 */
type SeloProps = React.ComponentProps<"span"> & {
  /** Obsoleto: o tipo sempre tem marcador (o ponto, se não houver ícone). */
  dot?: boolean;
  /** Ícone no lugar do ponto: vira o marcador da EtiquetaComMarcador. */
  icon?: React.ReactNode;
  /** Obsoleto: o texto é sempre graphite-700. */
  tone?: "neutral" | "primary";
  /** "md" (padrão): tamanho automático. "sm": sempre o tamanho do celular. */
  size?: "md" | "sm";
};

function Selo({ dot: _dot, icon, tone: _tone, size = "md", ...props }: SeloProps) {
  return (
    <EtiquetaComMarcador
      data-obsoleto="selo"
      marcador={React.isValidElement(icon) ? icon : "ponto"}
      tamanho={size === "sm" ? "pequena" : "auto"}
      {...props}
    />
  );
}

export { Selo };
