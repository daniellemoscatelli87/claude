import * as React from "react";
import { Lightbulb, StickyNote } from "lucide-react";

import { cn } from "./utils";
import { IconeComBase } from "./painel-dados";

/**
 * Nota
 *
 * Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, uma observação, um "Para quem" num card.
 * Não é um alerta nem um aviso temporário: não conta um acontecimento nem um estado (sucesso, aviso, erro) e não some.
 * Por isso não usa as cores de estado.
 *  - Card branco (--card) com cantos --radius-lg.
 *  - Três partes: ícone, termo em destaque e descrição. O termo vem do tipo ("Dica" ou "Observação") e pode ser trocado
 *    por `rotulo` ("Para quem", "Exemplo fictício"); um ":" no fim do termo é tirado, porque o termo fica sozinho.
 *  - O ícone fica sozinho à esquerda, numa base redonda (32 px; 40 px a partir de 28 rem de largura), base rosa clara e
 *    ícone na cor da marca; à direita, o termo em negrito em cima e a descrição embaixo. Sem linha de separação.
 *  - Ícone: "dica" (lâmpada) para uma sugestão de como fazer; "observacao" (bloco de anotação) para um esclarecimento.
 *    O "i" fica para os alertas de informação, para o mesmo sinal não ter dois sentidos. `icone` troca o ícone.
 *  - Descrição em 14 px, linhas de 20 px, em --muted-foreground; cada linha vai até o fim antes de quebrar.
 *  - Uma onda decorativa fica no canto inferior esquerdo, perto do ícone, na mesma cor da base do ícone
 *    (--primary-muted), só como enfeite (escondida dos leitores de tela).
 *  - Sobre um fundo cinza (a página, por exemplo), fica sem borda: o fundo já separa o card. Sobre um fundo branco ou
 *    muito claro (dentro de um card, por exemplo), use `borda`: uma borda fina de 1 px na cor das bordas, para a nota
 *    não se misturar com o fundo.
 *  - Ocupa a largura do conteúdo em volta; não tem fechar nem ação.
 */
type TipoDaNota = "dica" | "observacao";
const ICONE_DO_TIPO: Record<TipoDaNota, React.ElementType> = { dica: Lightbulb, observacao: StickyNote };
const TERMO_DO_TIPO: Record<TipoDaNota, string> = { dica: "Dica", observacao: "Observação" };

type NotaProps = React.ComponentProps<"div"> & {
  tipo?: TipoDaNota;
  /** Termo em destaque (padrão: "Dica" ou "Observação", conforme o tipo). */
  rotulo?: React.ReactNode;
  /** Troca o ícone do tipo (ícone lucide). */
  icone?: React.ReactNode;
  /** Borda fina, para usar sobre fundo branco ou muito claro. */
  borda?: boolean;
};

/** Onda do canto inferior esquerdo, na cor da base do ícone. */
function OndaDaNota() {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 240 120"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 h-8 w-28 -scale-x-100 @min-[28rem]/nota:h-10 @min-[28rem]/nota:w-44"
    >
      <path d="M0 120 C 70 112, 120 92, 170 70 S 228 22, 240 0 L 240 120 Z" className="fill-[color:var(--primary-muted)] opacity-60" />
      <path d="M70 120 C 130 114, 175 100, 205 80 S 236 46, 240 34 L 240 120 Z" className="fill-[color:var(--primary-muted)]" />
    </svg>
  );
}

function Nota({ tipo = "observacao", rotulo, icone, borda = false, className, children, ...props }: NotaProps) {
  const Icone = ICONE_DO_TIPO[tipo];
  const termo = rotulo ?? TERMO_DO_TIPO[tipo];
  const termoLimpo = typeof termo === "string" ? termo.replace(/\s*:\s*$/, "") : termo;
  return (
    <div
      data-slot="nota"
      data-tipo={tipo}
      data-borda={borda || undefined}
      className={cn("@container/nota relative isolate min-w-0 overflow-hidden rounded-lg bg-card text-left text-body-sm leading-5 text-wrap", borda && "border border-border", className)}
      {...props}
    >
      <OndaDaNota />
      <div className="relative flex items-start gap-4 p-4 @min-[28rem]/nota:px-6 @min-[28rem]/nota:py-5">
        <IconeComBase tom="clicavel" redonda tamanho="sm" className="@min-[28rem]/nota:h-10 @min-[28rem]/nota:w-10 @min-[28rem]/nota:[&>svg]:h-5 @min-[28rem]/nota:[&>svg]:w-5">
          {icone ?? <Icone />}
        </IconeComBase>
        <p className="m-0 flex min-w-0 flex-1 flex-col gap-1 self-center">
          <strong className="font-bold text-foreground @min-[28rem]/nota:text-body @min-[28rem]/nota:leading-6">{termoLimpo}</strong>
          <span className="sr-only">: </span>
          <span className="text-muted-foreground">{children}</span>
        </p>
      </div>
    </div>
  );
}

export { Nota };
export type { NotaProps, TipoDaNota };
