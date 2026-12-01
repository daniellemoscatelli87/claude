import * as React from "react";
import { EtiquetaDeSecao, htmlDaEtiquetaDeSecao } from "./etiqueta";
import { cn } from "./utils";

/**
 * CardDeConvite (convite que fecha uma página)
 *
 * O convite principal de uma página de apresentação: mídia redonda (foto de quem convida ou um ícone), título, texto,
 * assinatura opcional e a ação. O modelo é o card "Vamos construir juntos?" da Rede de Parceiros.
 *
 * Card branco grande e bem arredondado; à esquerda, a mídia num círculo com um anel rosa suave; à direita, a etiqueta
 * de seção, o título, o texto (com um trecho em negrito, se quiser), um divisor fino e, embaixo, a assinatura (nome e
 * uma linha) à esquerda e a ação à direita: a pílula cheia na cor da marca e, se houver, um link secundário antes dela.
 *
 * Use no fim de uma página de apresentação, para o convite principal dela (um por página): entrar na rede, cadastrar a
 * empresa num programa.
 * - Mídia: `foto` quando uma pessoa convida e assina (a pessoa da foto e a da assinatura são a mesma); `icone` quando o
 *   convite é de um programa ou serviço, sem pessoa (o ícone fica na base cinza, na cor da marca, dentro do mesmo anel).
 * - Assinatura: opcional; sem ela, o rodapé tem só as ações, na ponta direita.
 * - Título: sem destaque, todo na cor da marca; com um destaque entre **asteriscos**, o título fica na cor do texto e
 *   só o destaque na cor da marca.
 *
 * Celular (até 767 px): uma coluna, tudo centralizado, mídia de 96 px; a assinatura em cima e a ação embaixo. Do tablet
 * em diante: mídia de 160 px à esquerda e o conteúdo à direita; assinatura e ação na mesma linha, a ação na ponta
 * direita. Com o link secundário, quando o rodapé é estreito (menos de 40rem), o botão e o link ficam na largura toda,
 * um embaixo do outro, o botão em cima. Sem sombra parada; a sombra difusa aparece com o mouse em cima, do tablet em
 * diante. Com "menos movimento", a seta do botão não se move.
 *
 * Uma fonte só do desenho: as classes .ds-card-convite do theme.css (bloco "@ds-css-puro:card-convite"). Este
 * componente só monta o HTML com elas; as páginas em HTML puro usam as mesmas classes (htmlDoCardDeConvite monta o HTML).
 *
 * A foto é decorativa por padrão (alt vazio), porque a assinatura já diz o nome de quem convida; o ícone também é
 * decorativo.
 */

export type AcaoDoConvite = {
  rotulo: string;
  /** Com href, vira um link; sem href, um botão (onClick). */
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
};

export type CardDeConviteProps = Omit<React.ComponentProps<"article">, "children"> & {
  /** Mídia, opção 1: endereço da foto de quem convida (quadrada; aparece redonda). */
  foto?: string;
  /** Texto alternativo da foto. Vazio (padrão) quando a assinatura já diz o nome. */
  fotoAlt?: string;
  /** Mídia, opção 2 (no lugar da foto): ícone (Lucide ou SVG de traço), decorativo. */
  icone?: React.ReactNode;
  /** Texto da etiqueta de seção acima do título ("Um convite"). */
  selo?: string;
  /** Título; um destaque entre **asteriscos** fica na cor da marca (e o resto, na cor do texto). */
  titulo: string;
  /** O texto do convite. Aceita <strong> para o trecho principal. */
  texto: React.ReactNode;
  /** Quem assina: o nome e uma linha (cargo, estúdio). Opcional: sem ela, o rodapé tem só as ações. */
  assinatura?: { nome: string; descricao?: string };
  /** A ação principal (pílula cheia, com a seta). */
  acao: AcaoDoConvite;
  /** Link secundário, discreto, antes da ação principal (opcional). */
  secundaria?: AcaoDoConvite;
  nivelTitulo?: "h2" | "h3";
};

const Seta = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

function Acao({ acao, className, seta }: { acao: AcaoDoConvite; className: string; seta?: boolean }) {
  if (acao.href) {
    return (
      <a className={className} href={acao.href} onClick={acao.onClick}>
        {acao.rotulo}
        {seta && <Seta />}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={acao.onClick}>
      {acao.rotulo}
      {seta && <Seta />}
    </button>
  );
}

/** Título com o destaque entre **asteriscos** num <span class="ds-card-convite__destaque">. */
function tituloComDestaque(titulo: string) {
  return titulo.split(/\*\*(.+?)\*\*/).map((parte, i) => (i % 2 ? <span key={i} className="ds-card-convite__destaque">{parte}</span> : parte));
}

function CardDeConvite({
  foto,
  fotoAlt = "",
  icone,
  selo,
  titulo,
  texto,
  assinatura,
  acao,
  secundaria,
  nivelTitulo: Titulo = "h2",
  className,
  id,
  ...props
}: CardDeConviteProps) {
  const automatico = React.useId();
  const idDoTitulo = `${id ?? automatico}-titulo`;
  return (
    <article data-slot="card-de-convite" id={id} aria-labelledby={idDoTitulo} className={cn("ds-card-convite", className)} {...props}>
      <span className="ds-card-convite__luz" aria-hidden="true" />
      {foto ? (
        <div className="ds-card-convite__foto">
          <img src={foto} alt={fotoAlt} width={160} height={160} />
        </div>
      ) : icone ? (
        <div className="ds-card-convite__icone" aria-hidden="true">{icone}</div>
      ) : null}
      <div className="ds-card-convite__conteudo">
        {selo && (
          <p className="ds-card-convite__selo">
            <EtiquetaDeSecao>{selo}</EtiquetaDeSecao>
          </p>
        )}
        <Titulo className="ds-card-convite__titulo" id={idDoTitulo}>{tituloComDestaque(titulo)}</Titulo>
        <p className="ds-card-convite__texto">{texto}</p>
        <div className="ds-card-convite__rodape">
          {assinatura && (
            <p className="ds-card-convite__assinatura">
              <strong>{assinatura.nome}</strong>
              {assinatura.descricao && <span>{assinatura.descricao}</span>}
            </p>
          )}
          <div className="ds-card-convite__acoes">
            {secundaria && <Acao acao={secundaria} className="ds-card-convite__link" />}
            <Acao acao={acao} className="ds-card-convite__botao" seta />
          </div>
        </div>
      </div>
    </article>
  );
}

function escapar(texto: string) {
  return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const SETA_HTML =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

/** Ação em HTML puro. Com href, um link; sem href, um botão. `atributos`: atributos a mais, já escritos em HTML
 *  (por exemplo data-abrir-cadastro ou onclick). */
type AcaoEmHtml = { rotulo: string; href?: string; atributos?: string };

function htmlDaAcao(acao: AcaoEmHtml, classe: string, seta: boolean) {
  const extra = acao.atributos ? ` ${acao.atributos}` : "";
  const conteudo = `${escapar(acao.rotulo)}${seta ? SETA_HTML : ""}`;
  return acao.href
    ? `<a class="${classe}" href="${escapar(acao.href)}"${extra}>${conteudo}</a>`
    : `<button type="button" class="${classe}"${extra}>${conteudo}</button>`;
}

/** HTML do card para páginas em HTML puro (as mesmas classes do componente). Mídia: `foto` ou `svgDoIcone` (o <svg>
 *  do ícone). `textoHtml` é HTML confiável (aceita <strong>); os outros textos são escapados, e um destaque do título
 *  entre **asteriscos** vira o <span class="ds-card-convite__destaque">. `assinatura` é opcional. `classe`: classes a
 *  mais no card (por exemplo a de entrada da página). */
export function htmlDoCardDeConvite({
  id,
  foto,
  fotoAlt = "",
  svgDoIcone,
  selo,
  titulo,
  textoHtml,
  assinatura,
  acao,
  secundaria,
  nivelTitulo = "h2",
  classe,
}: {
  /** id do título (o card e a seção apontam para ele com aria-labelledby). */
  id: string;
  foto?: string;
  fotoAlt?: string;
  svgDoIcone?: string;
  selo?: string;
  titulo: string;
  textoHtml: string;
  assinatura?: { nome: string; descricao?: string };
  acao: AcaoEmHtml;
  secundaria?: AcaoEmHtml;
  nivelTitulo?: "h2" | "h3";
  classe?: string;
}) {
  return [
    `<article class="${classe ? `${escapar(classe)} ` : ""}ds-card-convite" aria-labelledby="${escapar(id)}">`,
    `  <span class="ds-card-convite__luz" aria-hidden="true"></span>`,
    ...(foto
      ? [`  <div class="ds-card-convite__foto"><img src="${escapar(foto)}" alt="${escapar(fotoAlt)}" width="160" height="160"></div>`]
      : svgDoIcone
        ? [`  <div class="ds-card-convite__icone" aria-hidden="true">${svgDoIcone}</div>`]
        : []),
    `  <div class="ds-card-convite__conteudo">`,
    ...(selo ? [`    <p class="ds-card-convite__selo">${htmlDaEtiquetaDeSecao(selo)}</p>`] : []),
    `    <${nivelTitulo} class="ds-card-convite__titulo" id="${escapar(id)}">${escapar(titulo).replace(/\*\*(.+?)\*\*/g, '<span class="ds-card-convite__destaque">$1</span>')}</${nivelTitulo}>`,
    `    <p class="ds-card-convite__texto">${textoHtml}</p>`,
    `    <div class="ds-card-convite__rodape">`,
    ...(assinatura
      ? [`      <p class="ds-card-convite__assinatura"><strong>${escapar(assinatura.nome)}</strong>${assinatura.descricao ? `<span>${escapar(assinatura.descricao)}</span>` : ""}</p>`]
      : []),
    `      <div class="ds-card-convite__acoes">`,
    ...(secundaria ? [`        ${htmlDaAcao(secundaria, "ds-card-convite__link", false)}`] : []),
    `        ${htmlDaAcao(acao, "ds-card-convite__botao", true)}`,
    `      </div>`,
    `    </div>`,
    `  </div>`,
    `</article>`,
  ].join("\n");
}

export { CardDeConvite };
