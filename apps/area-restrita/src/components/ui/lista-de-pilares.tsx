import * as React from "react";
import { cn } from "./utils";

/**
 * ListaDePilares (3 a 5 ideias com ícone, em sequência)
 *
 * O modelo dos passos "Como funciona a parceria" do Projeto Piloto do site (decisão da dona do produto, 30/11/2026),
 * com a animação: cada passo tem o ícone num círculo só com contorno, título e uma frase; entre os passos, uma linha
 * fina com um nó no meio e uma luz que percorre a linha. Quando a luz passa, o círculo ganha o fundo rosa e depois
 * volta a ser só o contorno (o passo 1 acende quando a luz sai dele; os outros, quando a luz chega).
 * Usada também nos pilares "Contato · Relacionamento · Indicação" da Rede de Parceiros.
 *
 * O desenho está todo nas classes .ds-pilares… do theme.css (bloco @ds-css-puro:lista-de-pilares): este componente só
 * monta o HTML. As páginas em HTML puro usam as mesmas classes.
 *
 * Responsiva pela própria largura, com os mesmos pontos do site: um embaixo do outro, com a linha vertical, abaixo de
 * 45rem; lado a lado a partir de 45rem; maior a partir de 60rem. É uma lista ordenada (<ol>) quando a ordem importa
 * (`ordenada`, padrão); as ligações são só decorativas (aria-hidden). Com "menos movimento", tudo fica parado e os
 * círculos ficam só com o contorno.
 *
 * Exceção à regra do ícone com base (decisão da dona do produto, 30/11/2026): os passos são um componente à parte e
 * mantêm a cor da marca no ícone, mesmo sem clique.
 */

export type Pilar = {
  icone: React.ReactNode;
  /** Título curto. Aceita quebra de linha (<br />), que só aparece com os passos lado a lado. */
  titulo: React.ReactNode;
  texto: React.ReactNode;
};

export type ListaDePilaresProps = {
  pilares: Pilar[];
  /** Nome da lista para leitores de tela ("Como funciona a parceria"). */
  rotulo: string;
  ordenada?: boolean;
  /** Mostra a linha que liga os ícones, com a luz (padrão: sim). Sem a linha, o espaço entre os passos continua. */
  linha?: boolean;
  /** Luz percorrendo a linha e círculos que acendem (padrão: sim). "Menos movimento" sempre desliga. */
  animar?: boolean;
  /** "padrao": círculo de 64 px e ícone de 32 px (o do site). "compacto": 56 px e 28 px. */
  tamanho?: "padrao" | "compacto";
  nivel?: 3 | 4;
  className?: string;
};

function ListaDePilares({
  pilares,
  rotulo,
  ordenada = true,
  linha = true,
  animar = true,
  tamanho = "padrao",
  nivel = 3,
  className,
}: ListaDePilaresProps) {
  const Lista = ordenada ? "ol" : "ul";
  const H = `h${nivel}` as "h3" | "h4";
  return (
    <div
      data-slot="lista-de-pilares"
      className={cn(
        "ds-pilares",
        tamanho === "compacto" && "ds-pilares--compacto",
        !linha && "ds-pilares--sem-linha",
        !animar && "ds-pilares--parado",
        className,
      )}
    >
      <Lista role="list" aria-label={rotulo} className="ds-pilares__lista">
        {pilares.map((p, i) => (
          <React.Fragment key={i}>
            {i > 0 && (
              <li className="ds-pilares__ligacao" aria-hidden="true">
                <span className="ds-pilares__feixe" />
                <span className="ds-pilares__no" />
              </li>
            )}
            <li className="ds-pilares__passo">
              <span className="ds-pilares__icone" aria-hidden="true">{p.icone}</span>
              <H className="ds-pilares__titulo">{p.titulo}</H>
              <p className="ds-pilares__texto">{p.texto}</p>
            </li>
          </React.Fragment>
        ))}
      </Lista>
    </div>
  );
}

export { ListaDePilares };
