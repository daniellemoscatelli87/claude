"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "./utils";
import { ligarCarrosselDeDepoimentos } from "./ligar-carrossel-de-depoimentos";

/**
 * CarrosselDeDepoimentos (os cards de depoimento lado a lado, com as setas embaixo)
 *
 * Um card por tela no celular (o próximo aparece na borda), dois a partir de 640 px e três a partir de 1024 px, com a
 * mesma altura (a do maior depoimento). A trilha rola para o lado e para no começo de cada card; as setas (botões
 * redondos de contorno, com a dica do DS) andam um card por vez e ficam desabilitadas no começo e no fim.
 *
 * Respiro para o hover, já no componente (também no tema escuro): 16 px em cima da trilha (a subida de 6 px do card),
 * 96 px embaixo (a sombra --shadow-xl), com as setas subindo 48 px por cima do fim desse respiro, e a trilha avançando
 * sobre o respiro da seção dos lados (16 px no celular, 24 px a partir de 640 px), onde se apaga aos poucos para a
 * sombra não terminar numa linha. A seção em volta precisa desse respiro dos lados.
 *
 * - children: os cards (CardDeDepoimento), um por depoimento; cada um vai num item da trilha.
 * - rotulo: nome da trilha para leitores de tela (padrão "Depoimentos").
 * - textos: { anterior, proximo }, os nomes e as dicas das setas.
 *
 * Uma fonte só do desenho: as classes .ds-carrossel-depoimentos do theme.css (bloco "@ds-css-puro"); em HTML puro, o
 * mesmo HTML e ligarCarrosselDeDepoimentos() (ui/ligar-carrossel-de-depoimentos.ts). Mesmo arquivo nos dois DS.
 */
export type CarrosselDeDepoimentosProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
  rotulo?: string;
  textos?: { anterior?: string; proximo?: string };
  children: React.ReactNode;
};

function CarrosselDeDepoimentos({ rotulo = "Depoimentos", textos, className, children, ...props }: CarrosselDeDepoimentosProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const id = `ds-carrossel-${React.useId().replace(/:/g, "")}`;
  React.useEffect(() => (ref.current ? ligarCarrosselDeDepoimentos(ref.current) : undefined), []);
  const anterior = textos?.anterior ?? "Depoimentos anteriores";
  const proximo = textos?.proximo ?? "Próximos depoimentos";
  return (
    <div ref={ref} data-slot="carrossel-de-depoimentos" className={cn("ds-carrossel-depoimentos", className)} {...props}>
      <div className="ds-carrossel-depoimentos__trilha" id={id} role="region" aria-label={rotulo} tabIndex={0}>
        {React.Children.toArray(children).map((card, i) => (
          <div key={i} className="ds-carrossel-depoimentos__item">{card}</div>
        ))}
      </div>
      <div className="ds-carrossel-depoimentos__nav">
        <button type="button" className="ds-carrossel-depoimentos__botao" data-carrossel="anterior" aria-controls={id} aria-label={anterior} data-ds-dica={anterior} disabled>
          <ArrowLeft aria-hidden />
        </button>
        <button type="button" className="ds-carrossel-depoimentos__botao" data-carrossel="proximo" aria-controls={id} aria-label={proximo} data-ds-dica={proximo}>
          <ArrowRight aria-hidden />
        </button>
      </div>
    </div>
  );
}

export { CarrosselDeDepoimentos };
