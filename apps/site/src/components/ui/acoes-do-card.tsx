import * as React from "react";
import { Button } from "./button";
import { cn } from "./utils";

/**
 * AcoesDoCard (a linha da ação do card)
 *
 * Em todo tipo de card, a ação (botão) fica do lado direito ou ocupa a largura toda do card. Com 2 botões num card
 * pequeno, os dois ocupam a largura toda, um embaixo do outro (só no celular). No computador, se houver espaço, um ao
 * lado do outro.
 *
 * - Divisor em cima e a ação no lado DIREITO; a informação (tempo de leitura, data, preço) fica à esquerda (prop info).
 * - Celular (tela abaixo de 640 px): os botões ocupam a largura toda; com 2 botões, um embaixo do outro, o principal
 *   em cima. A informação fica numa linha só dela, em cima. Um link de texto continua à direita.
 * - Do tablet em diante: lado a lado, à direita; se não couberem, quebram para a linha de baixo, ainda à direita.
 * - Escreva a secundária ANTES da principal: a principal fica na ponta direita (e em cima, no celular).
 * - Par padrão: principal = Button (pílula preenchida); secundária = Button variant="link". Quando as duas ações
 *   importam de verdade: secundária = Button variant="outline" (contorno). Mais de 2 ações: a principal e o
 *   BotaoDeAcoes (as outras num menu); sem uma principal clara, só o BotaoDeAcoes.
 *
 * Uma fonte só do desenho: as classes .ds-acoes-do-card (+ --sem-divisor, __info, __botao) do theme.css (bloco
 * "@ds-css-puro:cards-acao"). O CardFooter do Card segue as mesmas regras. Páginas em HTML puro usam as mesmas classes.
 *
 * Links no celular (`linksNoCelular`): para o rodapé de um card que ocupa a tela toda no celular, como uma etapa de
 * cadastro, onde dois botões cheios, um embaixo do outro, pesariam demais. Recebe a ação principal e, se houver, a
 * secundária (por exemplo, Voltar e Salvar), no lugar dos filhos.
 * - Card largo (640 px ou mais): sem linha em cima; a secundária em link e a principal na pílula preenchida, juntas no
 *   canto inferior direito, com 16 px entre elas e 24 px de respiro até a borda do card.
 * - Card estreito (menos de 640 px): uma linha divisória que não encosta na borda (16 px de cada lado) e, embaixo, as
 *   duas ações em link, com o mesmo espaço em volta de cada uma; a principal na cor da marca e a secundária neutra.
 *   Sozinha, a principal fica no centro.
 * A largura que conta é a do card, não a da tela: num card estreito no computador, as ações também viram links.
 * Classes: .ds-acoes-do-card-links (+ __largo, __estreito), no mesmo bloco do theme.css.
 */
/** Uma ação do rodapé em links: o nome, o que ela faz e, se precisar, o ícone (só na secundária, à esquerda). */
export type AcaoEmLink = {
  rotulo: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** "submit" para enviar o formulário indicado em `form`. Padrão: "button". */
  type?: "button" | "submit";
  /** id do formulário que a ação envia (com type="submit"), quando o botão fica fora dele. */
  form?: string;
  icone?: React.ReactNode;
};

export type AcoesDoCardProps = React.ComponentProps<"div"> & {
  /** Informação à esquerda (tempo de leitura, data, preço). */
  info?: React.ReactNode;
  /** Divisor em cima (padrão: sim). Sem divisor quando o card já separa o rodapé de outro jeito. */
  divisor?: boolean;
  /** Rodapé de card que ocupa a tela toda no celular: as ações viram links quando o card fica estreito. */
  linksNoCelular?: { principal: AcaoEmLink; secundaria?: AcaoEmLink };
};

/**
 * LinkDaAcao: a ação em link de texto, sublinhada, com altura boa para o toque (40 px; 44 px em telas de toque).
 * tom "marca" (padrão) na cor de texto da marca; tom "neutro" na cor do texto, com o ícone em cinza (para Voltar e
 * ações de apoio). O sublinhado fica leve e ganha a cor do texto ao passar o mouse.
 */
type LinkDaAcaoProps = React.ComponentProps<"button"> & { tom?: "marca" | "neutro" };

function LinkDaAcao({ tom = "marca", className, ...props }: LinkDaAcaoProps) {
  return (
    <button
      type="button"
      data-slot="link-da-acao"
      data-tom={tom}
      className={cn(
        "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-sm px-2 text-body-sm font-semibold underline underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none toque:min-h-11 disabled:pointer-events-none disabled:text-disabled-foreground disabled:no-underline [&>svg]:size-4 [&>svg]:shrink-0",
        tom === "marca" ? "text-primary-text decoration-primary/30" : "text-foreground decoration-foreground/25 [&>svg]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function AcoesEmLink({ principal, secundaria, className, ...props }: React.ComponentProps<"div"> & { principal: AcaoEmLink; secundaria?: AcaoEmLink }) {
  const sec = secundaria && (
    <LinkDaAcao tom="neutro" type={secundaria.type ?? "button"} form={secundaria.form} onClick={secundaria.onClick}>
      {secundaria.icone}
      {secundaria.rotulo}
    </LinkDaAcao>
  );
  const acaoPrincipal = { type: principal.type ?? "button", form: principal.form, onClick: principal.onClick };
  return (
    <div data-slot="acoes-do-card" className={cn("ds-acoes-do-card-links", className)} {...props}>
      <div className="ds-acoes-do-card-links__largo">
        {sec}
        <Button {...acaoPrincipal} forma="pilula">
          {principal.rotulo}
        </Button>
      </div>
      <div className="ds-acoes-do-card-links__estreito">
        {sec}
        <LinkDaAcao {...acaoPrincipal}>{principal.rotulo}</LinkDaAcao>
      </div>
    </div>
  );
}

function AcoesDoCard({ info, divisor = true, linksNoCelular, className, children, ...props }: AcoesDoCardProps) {
  if (linksNoCelular) return <AcoesEmLink principal={linksNoCelular.principal} secundaria={linksNoCelular.secundaria} className={className} {...props} />;
  return (
    <div data-slot="acoes-do-card" className={cn("ds-acoes-do-card", !divisor && "ds-acoes-do-card--sem-divisor", className)} {...props}>
      {info != null && info !== false && <span className="ds-acoes-do-card__info">{info}</span>}
      {children}
    </div>
  );
}

export { AcoesDoCard, LinkDaAcao };
