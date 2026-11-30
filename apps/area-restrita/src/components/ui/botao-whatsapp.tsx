"use client";

import * as React from "react";
import { Lightbulb, X } from "lucide-react";
import { cn } from "./utils";
import { IconeDeRedeSocial, svgDaRedeSocial } from "./link-de-rede-social";
import { Dica } from "./tooltip";

/**
 * BotaoWhatsApp (botão flutuante do WhatsApp)
 *
 * Botão redondo de 56 px no canto inferior direito que abre a conversa no WhatsApp em nova aba, com uma mensagem
 * pronta. Mesmo componente e mesma API nos dois design systems (pedido da dona do produto, 28/11/2026), documentado
 * junto das peças de redes sociais (LinkDeRedeSocial). Só os valores padrão mudam: o número e a mensagem de cada marca.
 *
 * - Cor: o verde oficial do WhatsApp (--marca-whatsapp, #25D366) com o ícone branco: exceção da dona do produto ao DS
 *   (19/11/2026). O ícone é o mesmo do LinkDeRedeSocial (IconeDeRedeSocial rede="whatsapp").
 * - Posição: 20 px da borda (24 px a partir de 640 px), somando a área segura do aparelho (env(safe-area-inset-*)).
 *   Camada 45: acima das faixas fixas (43) e dos outros flutuantes (44). Para não cobrir o fim da página, o último
 *   bloco (o rodapé) leva a classe .ds-espaco-botao-whatsapp (96 px embaixo, mais a área segura).
 * - 56 px de alvo (acima dos 44 px), nome acessível em `rotulo` (com "(abre em nova aba)"), foco com anel --ring.
 * - Hover: cresce 5%; parado com "menos movimento".
 * - Uma fonte só do desenho: as classes .ds-botao-whatsapp (+ --na-caixa) do theme.css (bloco "@ds-css-puro"); as
 *   páginas em HTML puro usam as mesmas classes (HTML pronto em htmlDoBotaoWhatsApp).
 * - Dica (30/11/2026): o `titulo` aparece na Dica do DS, à esquerda; no HTML puro, no data-ds-dica (nunca o title).
 *
 * fixo — true (padrão): fixo na página. false: dentro de uma caixa (demonstrações), com a classe --na-caixa.
 *
 * AvisoDoWhatsApp (30/11/2026): o balão que chama para a conversa ("Tem um projeto? / Vamos conversar sobre ele."),
 * no modelo dos balões do DS (Tooltip informacional) e sempre à esquerda do botão, com a seta apontando para ele.
 * Decisão da dona do produto, 30/11/2026: "Pode atualizar para o modelo do tooltip do DS e fazer ele abrir do lado
 * esquerdo pra não ficar acima dos ícones de redes sociais." Classes .ds-aviso-whatsapp (bloco "@ds-css-puro"); HTML
 * pronto em htmlDoAvisoDoWhatsApp.
 */

// Valores padrão do Dani Moscatelli (o botão de todas as páginas do site; nas páginas em HTML, htmlDoBotaoWhatsApp).
const PADRAO: { numero?: string; mensagem?: string; rotulo: string } = {
  numero: "5541997485414",
  mensagem: "Olá, Dani! Vim pelo site danimoscatelli.com.br e gostaria de conversar sobre um projeto.",
  rotulo: "Conversar com a Dani no WhatsApp",
};

/** @deprecated use var(--marca-whatsapp); mantido para quem já importava. */
export const VERDE_WHATSAPP = "#25D366";

export function linkWhatsApp(numero?: string, mensagem?: string) {
  return `https://wa.me/${numero ?? ""}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;
}

export type BotaoWhatsAppProps = Omit<React.ComponentProps<"a">, "href" | "children"> & {
  /** Número com DDI e DDD, só dígitos. */
  numero?: string;
  mensagem?: string;
  /** Nome lido pelos leitores de tela ("Conversar com a Dani no WhatsApp"). */
  rotulo?: string;
  titulo?: string;
  fixo?: boolean;
};

/** O ícone do WhatsApp (o mesmo do LinkDeRedeSocial). */
export function IconeWhatsApp({ className }: { className?: string }) {
  return <IconeDeRedeSocial rede="whatsapp" className={className} />;
}

function BotaoWhatsApp({
  numero = PADRAO.numero,
  mensagem = PADRAO.mensagem,
  rotulo = PADRAO.rotulo,
  titulo = "Conversar no WhatsApp",
  fixo = true,
  className,
  ...props
}: BotaoWhatsAppProps) {
  // O título aparece na dica do DS (mouse, foco e toque), à esquerda do botão; nunca no balão do navegador (title).
  return (
    <Dica texto={titulo} lado="left">
    <a
      data-slot="botao-whatsapp"
      href={linkWhatsApp(numero, mensagem)}
      target="_blank"
      rel="noopener"
      aria-label={`${rotulo} (abre em nova aba)`}
      className={cn("ds-botao-whatsapp", !fixo && "ds-botao-whatsapp--na-caixa", className)}
      {...props}
    >
      <IconeWhatsApp className="ds-botao-whatsapp__icone" />
    </a>
    </Dica>
  );
}

// Ícones do aviso em HTML puro: os mesmos do Lucide que o componente em React usa (Lightbulb e X).
const SVG_LAMPADA =
  '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>';
const SVG_FECHAR =
  '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

/** Chave padrão da sessão em que o aviso fica fechado. */
export const CHAVE_DO_AVISO_DO_WHATSAPP = "ds-aviso-whatsapp-fechado";

export type AvisoDoWhatsAppProps = {
  /** Primeira linha, em negrito ("Tem um projeto?"). */
  titulo: string;
  /** Segunda linha ("Vamos conversar sobre ele."). */
  texto?: string;
  /**
   * O que a ação faz, lido pelos leitores de tela depois do título e do texto (o nome do link começa pelo que está
   * escrito, regra 2.5.3 da WCAG). Padrão: o rótulo do botão ("Conversar com a Dani no WhatsApp"), mais "(abre em nova aba)".
   */
  destino?: string;
  rotuloFechar?: string;
  /** Link da conversa. Sem href, monta com numero e mensagem (padrão: os do botão). */
  href?: string;
  numero?: string;
  mensagem?: string;
  /** Ícone na base rosa (padrão: lâmpada). */
  icone?: React.ReactNode;
  onAcao?: () => void;
  onFechar?: () => void;
  /** true (padrão): fixo na página, ao lado do BotaoWhatsApp fixo. false: dentro de uma caixa (demonstrações). */
  fixo?: boolean;
  /** O desenho do celular (o aviso de sempre do site, até 639 px) em qualquer largura: demonstração do celular numa caixa larga. */
  compacto?: boolean;
  /** Guarda o fechamento na sessão (sessionStorage). Desligue em demonstrações. */
  lembrarFechado?: boolean;
  chaveDaSessao?: string;
  /** Entrada com deslize e 3 balanços em direção ao botão (nunca com "menos movimento"). */
  animar?: boolean;
  className?: string;
};

/**
 * Aviso ao lado do botão do WhatsApp. A partir de 640 px: balão branco do padrão de balões (fundo --popover, borda fina
 * --border-strong, cantos --radius, sombra --shadow-md e a seta com a mesma borda), à esquerda do botão, centralizado
 * na altura dele. Até 639 px: o aviso de sempre do site, da margem esquerda até o botão (decisão da dona do produto,
 * 30/11/2026: "No desktop aprovado a mudança, no mobile deixar como está hj com 390px").
 * O balão todo abre a conversa; o X fecha. Fechado, não volta na mesma sessão; também some quando a pessoa clica nele.
 * Use junto de um BotaoWhatsApp com os mesmos `fixo` e o mesmo canto; um aviso por página.
 */
function AvisoDoWhatsApp({
  titulo,
  texto,
  destino = PADRAO.rotulo,
  rotuloFechar = "Fechar aviso",
  href,
  numero = PADRAO.numero,
  mensagem = PADRAO.mensagem,
  icone,
  onAcao,
  onFechar,
  fixo = true,
  compacto = false,
  lembrarFechado = true,
  chaveDaSessao = CHAVE_DO_AVISO_DO_WHATSAPP,
  animar = true,
  className,
}: AvisoDoWhatsAppProps) {
  const [fechado, setFechado] = React.useState(false);
  React.useEffect(() => {
    if (!lembrarFechado) return;
    try { if (sessionStorage.getItem(chaveDaSessao) === "1") setFechado(true); } catch { /* sem armazenamento */ }
  }, [lembrarFechado, chaveDaSessao]);
  const esconder = () => {
    setFechado(true);
    if (lembrarFechado) { try { sessionStorage.setItem(chaveDaSessao, "1"); } catch { /* sem armazenamento */ } }
    onFechar?.();
  };
  if (fechado) return null;
  return (
    <div
      data-slot="aviso-whatsapp"
      className={cn(
        "ds-aviso-whatsapp",
        !fixo && "ds-aviso-whatsapp--na-caixa",
        compacto && "ds-aviso-whatsapp--compacto",
        !animar && "ds-aviso-whatsapp--parado",
        className,
      )}
    >
      <a
        className="ds-aviso-whatsapp__acao"
        href={href ?? linkWhatsApp(numero, mensagem)}
        target="_blank"
        rel="noopener"
        onClick={() => { onAcao?.(); esconder(); }}
      >
        <span aria-hidden className="ds-aviso-whatsapp__icone">{icone ?? <Lightbulb />}</span>
        <span className="ds-aviso-whatsapp__textos">
          <span className="ds-aviso-whatsapp__titulo">{titulo}</span>{" "}
          {texto && <span className="ds-aviso-whatsapp__texto">{texto}</span>}
          <span className="ds-so-leitor"> {destino} (abre em nova aba)</span>
        </span>
      </a>
      <button type="button" className="ds-aviso-whatsapp__fechar" aria-label={rotuloFechar} onClick={esconder}>
        <X aria-hidden strokeWidth={2.25} />
      </button>
    </div>
  );
}

const escapar = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** O mesmo botão em HTML puro (páginas sem React): mesmas classes e mesmo ícone. */
export function htmlDoBotaoWhatsApp({ numero = PADRAO.numero, mensagem = PADRAO.mensagem, rotulo = PADRAO.rotulo, titulo = "Conversar no WhatsApp" }: { numero?: string; mensagem?: string; rotulo?: string; titulo?: string } = {}) {
  const svg = svgDaRedeSocial("whatsapp", "ds-botao-whatsapp__icone");
  return `<a class="ds-botao-whatsapp" href="${escapar(linkWhatsApp(numero, mensagem))}" target="_blank" rel="noopener" aria-label="${escapar(rotulo)} (abre em nova aba)" data-ds-dica="${escapar(titulo)}" data-ds-dica-lado="esquerda">${svg}</a>`;
}

/**
 * O mesmo aviso em HTML puro (páginas sem React): mesmas classes e mesmos ícones. Nessas páginas, quem fecha é o script
 * da página: no clique do X (.ds-aviso-whatsapp__fechar) e no da ação, põe o atributo hidden no aviso e guarda na sessão.
 */
export function htmlDoAvisoDoWhatsApp({
  titulo,
  texto,
  destino = PADRAO.rotulo,
  rotuloFechar = "Fechar aviso",
  href,
  numero = PADRAO.numero,
  mensagem = PADRAO.mensagem,
}: { titulo: string; texto?: string; destino?: string; rotuloFechar?: string; href?: string; numero?: string; mensagem?: string }) {
  const textoHtml = texto ? ` <span class="ds-aviso-whatsapp__texto">${escapar(texto)}</span>` : "";
  return (
    `<div class="ds-aviso-whatsapp">` +
    `<a class="ds-aviso-whatsapp__acao" href="${escapar(href ?? linkWhatsApp(numero, mensagem))}" target="_blank" rel="noopener">` +
    `<span class="ds-aviso-whatsapp__icone" aria-hidden="true">${SVG_LAMPADA}</span>` +
    `<span class="ds-aviso-whatsapp__textos"><span class="ds-aviso-whatsapp__titulo">${escapar(titulo)}</span>${textoHtml}` +
    `<span class="ds-so-leitor"> ${escapar(destino)} (abre em nova aba)</span></span>` +
    `</a>` +
    `<button type="button" class="ds-aviso-whatsapp__fechar" aria-label="${escapar(rotuloFechar)}">${SVG_FECHAR}</button>` +
    `</div>`
  );
}

export { BotaoWhatsApp, AvisoDoWhatsApp };
