import * as React from "react";

import { DivisorSuave } from "./painel-dados";

/**
 * Divisor do rodapé do card: o mesmo divisor que separa o cabeçalho do conteúdo nos cards do painel
 * (DivisorSuave, que some antes de chegar às laterais: nenhum divisor encosta nas bordas do card). O Card horizontal
 * mostra este divisor acima das ações (card com ação: divisor e botão no canto inferior direito). Cada design system
 * aponta para o próprio divisor.
 */
export function DivisorDoCard({ className }: { className?: string }) {
  return (
    <div data-slot="card-divisor" className={className}>
      <DivisorSuave />
    </div>
  );
}
