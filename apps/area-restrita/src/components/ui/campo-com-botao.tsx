"use client";

import * as React from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "./utils";
import { Input } from "./input";
import type { buttonVariants } from "./button";
import { BotaoDeEnvio, type EstadoDoEnvio } from "./botao-de-envio";
import { MensagemDeErro } from "./campo";

/**
 * CampoComBotao (um campo e um botão numa cápsula branca flutuante)
 *
 * Veio da inscrição por e-mail do bloco "Em breve" da página inicial do site Dani Moscatelli ("Seu e-mail
 * corporativo" + "Notificar lançamento"), que era feita à mão e não seguia o campo nem o botão do DS. Decisão da dona
 * do produto (29/11/2026, "Opção B"): a cápsula branca continua; por dentro, o Input e o Button do DS; o botão fica no
 * rosa clarinho, a variante "suave" do Button, com o texto mais escuro (--primary-text: 5,1:1 no Dani Moscatelli,
 * 5,2:1 no FindLook). Mesmo arquivo e mesma API nos dois design systems. Use quando há um campo e uma ação só; com a
 * variante suave, nunca para a ação principal da página.
 *
 * Desenho
 * - Cápsula: branco a 95% (--card), sombra --shadow-md, 8 px de respiro e 8 px entre o campo e o botão. Do tablet em
 *   diante (640 px), pílula, com o campo sem borda dentro dela e o botão à direita; no celular, cantos de 16 px, o
 *   campo com a borda do DS em cima e o botão na largura inteira embaixo.
 * - Campo: o Input do DS, texto de 16 px (o iPhone não dá zoom), 44 px no celular e 40 px no computador.
 * - Botão: o BotaoDeEnvio do DS (o Button com os estados de envio), pílula de 44 px, ícone opcional, variante
 *   `variante` (padrão "suave").
 * - Mensagem embaixo da cápsula: a ajuda (`ajuda`) ou o erro, numa região aria-live.
 *
 * Estados (`estado`, controlado pelo produto)
 * - "ocioso": pronto para enviar.
 * - "enviando": o botão fica ocupado (a cor dele a 80%, o giro e "Enviando…"), o campo fica só de leitura.
 * - "sucesso": o botão fica no verde de sucesso com o check e "Obrigado! Até breve!"; depois de `voltarApos` ms chama
 *   `onVoltar`, para o produto voltar a "ocioso". O campo se esvazia.
 * - "erro": o envio falhou: a mensagem `mensagens.erro` (ou `erro`) aparece embaixo da cápsula e o botão volta ao
 *   texto de sempre, para tentar de novo.
 * - E-mail inválido: o próprio componente confere (`validar`) antes de chamar `onEnviar`; se não passar, mostra
 *   `mensagens.invalido` embaixo, marca o campo (aria-invalid, borda de erro) e devolve o foco a ele. Some ao digitar.
 *
 * O desenho da cápsula e das mensagens são as classes .ds-campo-com-botao do theme.css (bloco "@ds-css-puro"); as
 * páginas em HTML puro usam as mesmas classes, com o botão .ds-campo-com-botao__botao .ds-botao-suave (HTML pronto em
 * htmlDoCampoComBotao).
 */

export type EstadoDoCampoComBotao = "ocioso" | "enviando" | "sucesso" | "erro";

/** Formato mínimo de e-mail: algo@algo.algo (o mesmo da página inicial do site). */
const FORMATO_DE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MENSAGENS_PADRAO = {
  enviando: "Enviando…",
  sucesso: "Obrigado! Até breve!",
  invalido: "Informe um e-mail válido.",
  erro: "Não foi possível enviar. Tente novamente.",
};

const PARA_O_BOTAO: Record<EstadoDoCampoComBotao, EstadoDoEnvio> = {
  ocioso: "parado",
  enviando: "enviando",
  sucesso: "feito",
  // Com erro, o botão volta ao texto de sempre: o motivo aparece embaixo da cápsula e o clique tenta de novo.
  erro: "parado",
};

export type CampoComBotaoProps = Omit<React.ComponentProps<"form">, "onSubmit" | "children"> & {
  /** Nome do campo lido pelos leitores de tela ("Seu e-mail corporativo"). O placeholder não substitui o rótulo. */
  rotulo: string;
  /** Texto de exemplo dentro do campo (padrão: o próprio rótulo). */
  placeholder?: string;
  /** Texto do botão ("Notificar lançamento"). */
  textoDoBotao: React.ReactNode;
  /** Ícone do botão no estado ocioso (por exemplo, <Bell />). Opcional. */
  icone?: React.ReactNode;
  /** Variante do Button. Padrão "suave" (rosa clarinho); "default" quando esta é a ação principal da página. */
  variante?: VariantProps<typeof buttonVariants>["variant"];
  estado?: EstadoDoCampoComBotao;
  /** Texto de apoio embaixo da cápsula (por exemplo, "Texto de apoio (exemplo)"). Com erro, o erro ocupa o lugar dele. */
  ajuda?: React.ReactNode;
  /** Textos dos estados: enviando, sucesso, invalido (e-mail fora do formato) e erro (envio que falhou). */
  mensagens?: Partial<typeof MENSAGENS_PADRAO>;
  /** Um erro vindo de fora (por exemplo, a resposta do servidor). Tem prioridade sobre mensagens.erro. */
  erro?: React.ReactNode;
  /** Marca o campo como inválido junto com `erro` (por exemplo, "Este e-mail já está na lista"). */
  campoInvalido?: boolean;
  /** Valor controlado do campo. Sem ele, o componente guarda o valor e o esvazia no sucesso. */
  valor?: string;
  onValorChange?: (valor: string) => void;
  /** Valor inicial (sem `valor`). */
  valorInicial?: string;
  /** Tipo do campo (padrão "email"). */
  tipo?: "email" | "text" | "tel" | "url";
  /** name e autocomplete do campo (padrão "email"). */
  nome?: string;
  autoComplete?: string;
  /** id do campo (padrão: um id gerado). */
  idDoCampo?: string;
  /** Confere o valor antes de enviar. Padrão: formato de e-mail quando tipo="email"; nenhum nos outros tipos. */
  validar?: (valor: string) => boolean;
  /** Chamado com o valor (sem espaços nas pontas) quando a pessoa envia e o valor passa na conferência. */
  onEnviar?: (valor: string) => void;
  /** Chamado depois de `voltarApos` ms no sucesso, para o produto voltar o estado a "ocioso". */
  onVoltar?: () => void;
  /** Tempo do sucesso na tela, em ms (padrão 4000, como na página inicial do site). */
  voltarApos?: number;
  /** Classe do bloco de fora (largura, margem). O form recebe as outras props (id, aria-label). */
  className?: string;
};

function CampoComBotao({
  rotulo, placeholder, textoDoBotao, icone, variante = "suave", estado = "ocioso", ajuda, mensagens, erro, campoInvalido,
  valor: valorControlado, onValorChange, valorInicial = "", tipo = "email", nome = "email", autoComplete = "email",
  idDoCampo, validar, onEnviar, onVoltar, voltarApos = 4000, className, ...props
}: CampoComBotaoProps) {
  const tx = { ...MENSAGENS_PADRAO, ...mensagens };
  const idGerado = React.useId();
  const id = idDoCampo ?? `${idGerado}-campo`;
  const idDaMensagem = `${id}-mensagem`;
  const campo = React.useRef<HTMLInputElement>(null);
  const [valorInterno, setValorInterno] = React.useState(valorInicial);
  const valor = valorControlado ?? valorInterno;
  const [invalidoLocal, setInvalidoLocal] = React.useState(false);

  const mudar = (novo: string) => {
    if (valorControlado === undefined) setValorInterno(novo);
    onValorChange?.(novo);
    if (invalidoLocal) setInvalidoLocal(false);
  };

  // No sucesso, o campo se esvazia (sem valor controlado; com ele, quem esvazia é o produto).
  React.useEffect(() => {
    if (estado === "sucesso" && valorControlado === undefined) setValorInterno("");
    if (estado !== "ocioso") setInvalidoLocal(false);
  }, [estado, valorControlado]);

  const conferir = validar ?? (tipo === "email" ? (v: string) => FORMATO_DE_EMAIL.test(v) : () => true);
  const ocupado = estado === "enviando" || estado === "sucesso";

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (ocupado) return;
    const limpo = valor.trim();
    if (!conferir(limpo)) {
      setInvalidoLocal(true);
      campo.current?.focus();
      return;
    }
    onEnviar?.(limpo);
  };

  const mensagemDeErro = invalidoLocal ? tx.invalido : erro ?? (estado === "erro" ? tx.erro : null);
  const invalido = invalidoLocal || (Boolean(erro) && Boolean(campoInvalido));
  const temMensagem = Boolean(mensagemDeErro) || Boolean(ajuda);

  return (
    <div data-slot="campo-com-botao" className={cn("min-w-0", className)}>
      <form noValidate onSubmit={enviar} className="ds-campo-com-botao" {...props}>
        <label htmlFor={id} className="sr-only">{rotulo}</label>
        <Input
          ref={campo}
          id={id}
          type={tipo}
          name={nome}
          autoComplete={autoComplete}
          inputMode={tipo === "email" ? "email" : undefined}
          placeholder={placeholder ?? rotulo}
          value={valor}
          onChange={(e) => mudar(e.target.value)}
          readOnly={ocupado}
          aria-invalid={invalido || undefined}
          aria-describedby={temMensagem ? idDaMensagem : undefined}
          className={cn(
            // Celular: o campo do DS, com borda, 44 px.
            "h-11 bg-input-background",
            // Do tablet em diante: sem borda nem fundo, dentro da pílula; o anel de foco passa para a cápsula inteira.
            "sm:h-10 sm:flex-1 sm:rounded-full sm:border-0 sm:bg-transparent sm:pl-4 sm:shadow-none sm:dark:bg-transparent",
            "sm:focus-visible:ring-0 sm:focus-visible:ring-offset-0 sm:pointer-coarse:h-11",
          )}
        />
        <BotaoDeEnvio
          type="submit"
          variant={variante}
          estado={PARA_O_BOTAO[estado]}
          textos={{ enviando: tx.enviando, feito: tx.sucesso }}
          icone={icone}
          onVoltar={onVoltar}
          voltarApos={voltarApos}
          className="h-11 w-full shrink-0 sm:w-auto"
        >
          {textoDoBotao}
        </BotaoDeEnvio>
      </form>
      <div id={idDaMensagem} aria-live="polite" className="ds-campo-com-botao__mensagens">
        {mensagemDeErro ? (
          <MensagemDeErro key={String(mensagemDeErro)}>{mensagemDeErro}</MensagemDeErro>
        ) : ajuda ? (
          <p className="ds-campo-com-botao__mensagem">{ajuda}</p>
        ) : null}
      </div>
    </div>
  );
}

const escapar = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Ícones Lucide do botão em HTML puro (LoaderCircle e Check), sem width/height: a classe dá os 16 px. */
const SVG_GIRO = '<svg data-icone="enviando" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';
const SVG_CHECK = '<svg data-icone="sucesso" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

/**
 * O mesmo CampoComBotao em HTML puro (páginas sem React, como a página inicial original do site). `svgDoIcone` é o
 * <svg> do ícone Lucide do estado ocioso, copiado da biblioteca de ícones do DS, sem width/height. O script da página
 * troca `data-estado` do botão ("ocioso" | "enviando" | "sucesso" | "erro"), o texto de `.ds-campo-com-botao__rotulo`,
 * `aria-invalid` do campo e o conteúdo de `.ds-campo-com-botao__mensagens` (que já é aria-live).
 */
export function htmlDoCampoComBotao({
  id = "campo-com-botao", rotulo, placeholder, textoDoBotao, svgDoIcone, ajuda, variante = "suave",
}: {
  id?: string; rotulo: string; placeholder?: string; textoDoBotao: string; svgDoIcone?: string; ajuda?: string; variante?: "suave" | "principal";
}) {
  const icone = svgDoIcone
    ? svgDoIcone.replace(/<svg\b/, '<svg data-icone="ocioso" aria-hidden="true" focusable="false"').replace(/\s(width|height)="[^"]*"/g, "")
    : "";
  const classeDoBotao = variante === "suave" ? "ds-botao-suave" : "ds-botao-principal";
  const mensagem = ajuda ? `<p class="ds-campo-com-botao__mensagem">${escapar(ajuda)}</p>` : "";
  return `<div class="ds-campo-com-botao-bloco">
  <form class="ds-campo-com-botao" id="${escapar(id)}" novalidate>
    <label class="ds-so-leitor" for="${escapar(id)}-campo">${escapar(rotulo)}</label>
    <input class="ds-campo-com-botao__campo" id="${escapar(id)}-campo" name="email" type="email" inputmode="email" autocomplete="email" placeholder="${escapar(placeholder ?? rotulo)}" aria-describedby="${escapar(id)}-mensagem">
    <button class="ds-campo-com-botao__botao ${classeDoBotao}" type="submit" data-estado="ocioso">
      ${icone}${SVG_GIRO}${SVG_CHECK}<span class="ds-campo-com-botao__rotulo" aria-live="polite">${escapar(textoDoBotao)}</span>
    </button>
  </form>
  <div class="ds-campo-com-botao__mensagens" id="${escapar(id)}-mensagem" aria-live="polite">${mensagem}</div>
</div>`;
}

export { CampoComBotao };
