"use client";

import * as React from "react";
import { Check, ChevronLeft, Clock, Lock, Pencil } from "lucide-react";
import { AcoesDoCard, LinkDaAcao } from "./acoes-do-card";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { cn } from "./utils";
import { ExclamationMark } from "./icones-complementares";

/**
 * Stepper (indicador de etapas) — progresso de um formulário em várias telas.
 *
 * Mostra em que etapa a pessoa está, o que já fez e o que vem depois, com etapas de mesma largura, em quatro desenhos
 * (abas numeradas, trilha com ícones, barra de progresso e lista vertical) e no StepperAcordeao. O mesmo arquivo nos
 * dois design systems (Dani Moscatelli e FindLook), com os tokens de cada marca.
 *
 * Cinco modelos com a mesma API e os mesmos estados (`variante`, e o StepperAcordeao):
 * - "abas" (padrão): abas numeradas ("01", "02"…) lado a lado sobre uma linha de base, todas com a mesma largura; o
 *   sublinhado da etapa atual desliza de uma aba para a outra.
 * - "icones": trilha com um ícone por etapa, sobre a mesma linha de base das abas, com o trecho da etapa atual que
 *   desliza; o marcador da etapa atual acende e cresce depois que o trecho chega até ela.
 * - "barra": barra de progresso compacta, com "Etapa 2 de 5", o nome da etapa e o percentual concluído. Para celular, gaveta,
 *   janela e qualquer espaço estreito. Só as partes coloridas, sem ícones: verde claro (passou), a primária cheia com o
 *   pulso (atual), rosa claro (precisa de atenção), âmbar claro (aguardando), azul claro (próxima) e o cinza claro de
 *   desabilitado (desabilitada).
 * - "vertical": lista vertical com o ícone, o título e a descrição curta de cada etapa (nunca o que foi preenchido), com a
 *   linha de base ao lado da lista e o
 *   trecho da etapa atual. Vai numa coluna ao lado do formulário (ver MolduraDoCadastro variante="vertical").
 * - StepperAcordeao (neste arquivo): todas as etapas numa página só, a atual aberta.
 *
 * Estados (iguais em todos os modelos, só com tokens do DS; o estado nunca depende só da cor):
 * - Próxima (pendente): azul claro (--info-muted), número ou ícone em --info-text; bloqueada (não abre antes da hora).
 * - Atual: marcador cheio na primária, nome em negrito, com o pulso das bolinhas da Lista de pilares na cor da marca
 *   (parado com "menos movimento"); aria-current="step". Na barra: parte cheia na primária, com o mesmo pulso.
 * - Feita (já passou): verde claro (--success-muted, check em --success-text) com check no lugar do número ou do ícone.
 *   Na barra: parte verde clara. Com `onIrPara`, vira botão e reabre a etapa. Hover muda a cor dos elementos
 *   (contorno do marcador na cor do estado e nome sublinhado), nunca um bloco de fundo; anel de foco.
 * - Precisa de atenção (`comAtencao`): rosa claro de erro sólido (--error-muted), sem contorno, e o "!" sozinho, sem
 *   círculo (ExclamationMark, de ui/icones-complementares), em --error-text, no lugar do número ou do ícone. Na barra: a
 *   parte no mesmo rosa claro. Também reabre com `onIrPara`.
 * - Aguardando (`aguardando`): a etapa espera algo que não depende da pessoa (uma análise, uma confirmação). Fundo âmbar
 *   claro (--warning-muted) e relógio (--warning-text) no lugar do número ou do ícone. Na barra: parte no mesmo âmbar
 *   claro. Reabre com `onIrPara`.
 * - Desabilitada (`desabilitadas`): a pessoa não pode abrir nem avançar para ela agora. Base cinza (--disabled) com
 *   cadeado cinza (--disabled-foreground) no lugar do número ou do ícone, nome no mesmo cinza; nunca é botão
 *   (aria-disabled). Na barra: parte no mesmo cinza claro (--disabled).
 *   Diga perto do Stepper quando ela vai abrir.
 * Barra de progresso: cada etapa é uma parte da barra na cor do estado, sólida, sem contorno e sem ícone. Quem diz o
 *   estado em palavras é o cabeçalho da barra (etapa e nome), o aviso na área de conteúdo e, no celular, a mensagem.
 * Mensagens do estado ("Precisa de atenção", "Aguardando", "Indisponível por enquanto"), na lista vertical e no
 *   acordeão: só em telas de celular (menos de 768 px), no formato dos alertas e sem ícone: uma caixa na cor do estado,
 *   o nome do estado em negrito na cor dele e, embaixo, um contexto breve em cinza (`contexto` da etapa, por exemplo
 *   "Confira o CEP."). No acordeão, a caixa ocupa a largura toda da etapa e o "Editar" fica dentro dela, à direita,
 *   depois de um divisor. No computador, o contexto maior vai no aviso da área de conteúdo (Alerta com ação).
 * Linha das etapas (abas e trilha com ícones): sem linha entre os marcadores. Uma linha cinza de base embaixo das
 * etapas, de um tom só, que nunca escurece conforme a pessoa avança, e o trecho da etapa atual marcado na primária, que
 * desliza de uma etapa para a outra.
 * Na lista vertical: uma linha cinza clara (--border) liga um marcador ao seguinte, de um tom só, que nunca muda de cor;
 * a etapa atual se destaca só pelo marcador.
 * Nas abas numeradas, a legenda "Etapa N", no menor tamanho de texto, fica embaixo do nome: a posição continua à vista
 * mesmo quando o check ou o "!" ocupa o lugar do número.
 * - Todas feitas: `atual` igual ao número de etapas.
 *
 * Responsivo pela largura do próprio Stepper (não da tela). Abas e ícones mostram os nomes quando todas as etapas
 * cabem com a mesma largura; quando não cabem, mostram "Etapa X de N · nome da etapa atual" e só os marcadores (os
 * nomes continuam para leitores de tela). Nunca cortam o nome com reticências. Antes da primeira medida (HTML gerado no
 * servidor), vale a regra por largura: nomes a partir de 640 px.
 */
export type StepperEtapa = {
  titulo: string;
  /** Uma frase sobre a etapa. Visível no "vertical" e no acordeão; nas abas e nos ícones fica para leitores de tela. */
  descricao?: string;
  /**
   * Segunda linha, embaixo do nome (uma data, "12/12, 14:00"), em cinza e menor. Ponha a data aqui, e
   * não no título: o nome continua curto e o Stepper só fica compacto quando os nomes não cabem de verdade.
   */
  detalhe?: string;
  /** Ícone da etapa (lucide, sem tamanho): usado no "icones"; no "vertical", entra no lugar do número. */
  icone?: React.ReactNode;
  /**
   * Contexto breve do estado, uma frase curta ("Confira o CEP.", "Estamos conferindo o CNPJ."): vai depois do nome do
   * estado na mensagem do celular (vertical e acordeão) e é lido pelos leitores de tela. Vale para as etapas com
   * atenção, aguardando ou desabilitadas.
   */
  contexto?: string;
};

export type StepperVariante = "abas" | "icones" | "barra" | "vertical";

export type StepperTextos = {
  etapa?: string;
  de?: string;
  concluida?: string;
  atualTexto?: string;
  pendente?: string;
  atencao?: string;
  aguardando?: string;
  desabilitada?: string;
  voltarPara?: string;
  todasConcluidas?: string;
  /** Não aparece mais: a barra mostra o percentual concluído no lugar da próxima etapa. Mantido para não quebrar. */
  proxima?: string;
  /** Texto depois do percentual na barra ("40% concluído"). */
  concluidoPercentual?: string;
  editar?: string;
  voltar?: string;
  salvar?: string;
};

export type StepperProps = {
  etapas: StepperEtapa[];
  /** Índice da etapa atual (começa em 0). Igual ao número de etapas: todas feitas. */
  atual: number;
  /** Índices das etapas concluídas. Padrão: todas as anteriores à atual. */
  concluidas?: number[];
  /** Etapas feitas que precisam de atenção (algo a corrigir): rosa claro com o "!". */
  comAtencao?: number[];
  /** Etapas que esperam algo que não depende da pessoa (uma análise, uma confirmação): âmbar com relógio. */
  aguardando?: number[];
  /** Etapas que a pessoa não pode abrir agora: cinza com cadeado, sem clique (aria-disabled). */
  desabilitadas?: number[];
  /** Abre uma etapa feita (voltar sem perder dados). Sem esta função, as etapas não são clicáveis. */
  onIrPara?: (indice: number) => void;
  /** Desenho do Stepper. Padrão: "abas". */
  variante?: StepperVariante;
  /** Nome da navegação para leitores de tela (padrão: "Etapas"). */
  rotulo?: string;
  /** Textos da interface. */
  textos?: StepperTextos;
  className?: string;
};

type Estado = "feita" | "atual" | "atencao" | "aguardando" | "desabilitada" | "pendente";

const TEXTOS_PADRAO: Required<StepperTextos> = {
  etapa: "Etapa",
  de: "de",
  concluida: "concluída",
  atualTexto: "etapa atual",
  pendente: "pendente",
  atencao: "precisa de atenção",
  aguardando: "em análise",
  desabilitada: "indisponível por enquanto",
  voltarPara: "Voltar para",
  todasConcluidas: "Todas as etapas concluídas",
  proxima: "Próxima",
  concluidoPercentual: "concluído",
  editar: "Editar",
  voltar: "Voltar",
  salvar: "Salvar",
};

const numero = (i: number) => String(i + 1).padStart(2, "0");

const useLayoutSeguro = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/** Estado de cada etapa, a regra única dos quatro desenhos e do acordeão. */
function useEstados({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, textos }: Pick<StepperProps, "etapas" | "atual" | "concluidas" | "comAtencao" | "aguardando" | "desabilitadas" | "onIrPara" | "textos">) {
  const tx = { ...TEXTOS_PADRAO, ...textos };
  const feitas = new Set(concluidas ?? etapas.map((_, i) => i).filter((i) => i < atual));
  const atencao = new Set(comAtencao ?? []);
  const espera = new Set(aguardando ?? []);
  const travadas = new Set(desabilitadas ?? []);
  /* A atual vence; depois, desabilitada (não abre), atenção, aguardando, feita e, por fim, próxima. */
  const estado = (i: number): Estado =>
    i === atual ? "atual" : travadas.has(i) ? "desabilitada" : atencao.has(i) ? "atencao" : espera.has(i) ? "aguardando" : feitas.has(i) ? "feita" : "pendente";
  const clicavel = (i: number) => Boolean(onIrPara) && passou(estado(i));
  const textoDoEstado = (e: Estado) => ({ atual: tx.atualTexto, feita: tx.concluida, atencao: tx.atencao, aguardando: tx.aguardando, desabilitada: tx.desabilitada, pendente: tx.pendente })[e];
  const total = etapas.length;
  /** O que o leitor de tela ouve em cada etapa: "Etapa 2 de 5, Dados da loja, Nome e CNPJ (etapa atual)". */
  const falado = (i: number, semAcao = false) => {
    const e = etapas[i]!;
    const st = estado(i);
    const extra = [e.detalhe, e.descricao, comMensagem(st) ? e.contexto : undefined].filter(Boolean).join(", ");
    return `${clicavel(i) && !semAcao ? `${tx.voltarPara} ${tx.etapa.toLowerCase()}` : tx.etapa} ${i + 1} ${tx.de} ${total}, ${e.titulo}${extra ? `, ${extra}` : ""} (${textoDoEstado(st)})`;
  };
  return { tx, estado, clicavel, falado, total };
}

/** Etapas por onde a pessoa já passou: reabrem com `onIrPara`. */
const passou = (e: Estado) => e === "feita" || e === "atencao" || e === "aguardando";
/** Estados com mensagem no celular (vertical e acordeão). */
const comMensagem = (e: Estado): e is "atencao" | "aguardando" | "desabilitada" => e === "atencao" || e === "aguardando" || e === "desabilitada";

/* Cores do marcador por estado, as mesmas em todos os modelos com marcador (semiótica: o mesmo sinal, o mesmo
   significado). Só tokens do DS, sólidos e sem contorno: sucesso claro (passou), erro claro (precisa de atenção), aviso
   claro (aguardando), a primária cheia (atual), informação clara (próxima) e os de desabilitado (desabilitada). */
const corDoMarcador: Record<Estado, string> = {
  pendente: "border-transparent bg-info-muted text-info-text",
  feita: "border-transparent bg-success-muted text-success-text",
  atual: "border-primary bg-primary text-primary-foreground",
  atencao: "border-transparent bg-error-muted text-error-text",
  aguardando: "border-transparent bg-warning-muted text-warning-text",
  desabilitada: "border-transparent bg-disabled text-disabled-foreground",
};
/* Tons da barra: cada parte na cor do estado, misturada ao fundo do card (sólida, sem o trilho cinza por baixo e sem
   contorno). A atual usa a primária cheia; a desabilitada, o mesmo cinza claro do marcador desabilitado. */
const tomDaBarra: Record<Estado, string> = {
  feita: "bg-[color-mix(in_srgb,var(--success)_32%,var(--card))]",
  atencao: "bg-[color-mix(in_srgb,var(--error)_18%,var(--card))]",
  aguardando: "bg-[color-mix(in_srgb,var(--warning)_28%,var(--card))]",
  atual: "bg-primary",
  pendente: "bg-[color-mix(in_srgb,var(--info)_26%,var(--card))]",
  desabilitada: "bg-disabled",
};

const foco = "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
/* Movimento das partes da barra: o mesmo da Timeline (escala a partir da origem, curva rápida no começo), e a troca
   de cor quando a etapa muda de estado. */
const linhaAnimada = "transition-[transform,background-color] duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:transition-none";
/* Nome de uma etapa clicável: no hover ganha sublinhado e a cor do texto, sem bloco de fundo. */
const nomeClicavel = "decoration-current/40 underline-offset-4 transition-colors duration-[var(--duration-fast)] group-hover:text-foreground group-hover:underline motion-reduce:transition-none";
/* Contorno do marcador clicável no hover: a cor de texto do próprio estado. */
const contornoNoHover: Partial<Record<Estado, string>> = { feita: "group-hover:border-[var(--success-text)]", atencao: "group-hover:border-[var(--error-text)]", aguardando: "group-hover:border-[var(--warning-text)]" };
/* Nome de cada estado: a atual em negrito escuro, a próxima em cinza, a desabilitada no cinza de desabilitado. */
const corDoNome = (e: Estado) => (e === "atual" ? "font-bold text-foreground" : e === "pendente" ? "font-semibold text-muted-foreground" : e === "desabilitada" ? "font-semibold text-disabled-foreground" : "font-semibold text-foreground");

/**
 * Pulso da etapa atual, a que a pessoa está preenchendo: a mesma animação das bolinhas da Lista de pilares (o pulso
 * `ds-pilares-pulso` do theme.css: um halo que cresce por fora e se apaga, numa volta de 2,8 s), na cor da marca.
 * Parado com "menos movimento".
 */
const pulsoDaAtual = "[--ds-pilares-halo:6px] [--ds-pilares-pulso:color-mix(in_srgb,var(--primary)_22%,transparent)] motion-safe:animate-[ds-pilares-pulso_2.8s_ease-in-out_infinite]";

/* Tom da mensagem do celular, no formato dos alertas: borda na cor do estado a 22%, fundo do card com a cor do estado
   a 7% (9% no aviso) e o nome do estado na cor de texto dele. A desabilitada fica neutra, nos cinzas de desabilitado. */
const tomDaMensagem = {
  atencao: { caixa: "border-[color:color-mix(in_oklab,var(--error)_22%,transparent)] bg-[color:color-mix(in_oklab,var(--error)_7%,var(--card))]", nome: "text-error-text", divisor: "bg-[color:color-mix(in_oklab,var(--error)_30%,transparent)]" },
  aguardando: { caixa: "border-[color:color-mix(in_oklab,var(--warning)_22%,transparent)] bg-[color:color-mix(in_oklab,var(--warning)_9%,var(--card))]", nome: "text-warning-text", divisor: "bg-[color:color-mix(in_oklab,var(--warning)_30%,transparent)]" },
  desabilitada: { caixa: "border-border bg-muted", nome: "text-disabled-foreground", divisor: "bg-border" },
} as const;

/**
 * Mensagem do estado, só em telas de celular (menos de 768 px), no formato dos alertas: uma caixa na cor do estado com o
 * nome do estado em negrito (com ponto final) e, embaixo, o contexto breve da etapa, em cinza. Sem ícone: o marcador já
 * mostra o sinal. No computador a caixa não aparece: quem dá o contexto é o aviso da área de conteúdo. O texto fica fora
 * da leitura (aria-hidden), porque o leitor de tela já ouve o estado e o contexto na etapa; a ação continua acessível.
 * A caixa fica dentro do botão da etapa, onde só cabem elementos de linha; por isso ela tem o desenho do Alerta compacto,
 * mas não usa o componente (o acordeão, que não tem esse limite, usa o Alerta).
 */
function MensagemDoEstado({ estado, nome, contexto, acao }: { estado: "atencao" | "aguardando" | "desabilitada"; nome: string; contexto?: string; acao?: React.ReactNode }) {
  const tom = tomDaMensagem[estado];
  return (
    <span data-slot="stepper-mensagem" className={cn("mt-4 flex w-full items-stretch gap-4 rounded-lg border px-4 py-3 text-left text-body-sm leading-5 md:hidden", tom.caixa)}>
      <span aria-hidden className="block min-w-0 flex-1 self-center">
        <span className={cn("block font-bold", tom.nome)}>{nome}.</span>
        {contexto && <span className="mt-1 block text-muted-foreground">{contexto}</span>}
      </span>
      {acao && (
        <>
          <span aria-hidden className={cn("w-px shrink-0 self-stretch", tom.divisor)} />
          <span className="flex shrink-0 items-center">{acao}</span>
        </>
      )}
    </span>
  );
}

/**
 * Marcador redondo: o ícone ou o número da etapa; no lugar dele, um check (feita), o "!" (atenção), um relógio
 * (aguardando) ou um cadeado (desabilitada). A etapa atual pulsa. Nos modelos com número, a legenda "Etapa N" embaixo do nome mantém
 * a posição à vista.
 * `timeline`: a etapa atual cresce e ganha sombra com curva de mola, depois que o trecho da linha chega até ela (o
 * atraso é a duração do movimento), como o Step Indicator da Timeline.
 */
function Marcador({ estado, indice, icone, tamanho, clicavel, timeline }: { estado: Estado; indice: number; icone?: React.ReactNode; comCheck?: boolean; tamanho: string; clicavel?: boolean; timeline?: boolean }) {
  const entrar = "animate-in zoom-in-50 fade-in duration-[var(--duration-slow)] ease-[var(--ease-back)] motion-reduce:animate-none";
  const conteudo =
    estado === "atencao" ? <ExclamationMark key="atencao" className={cn("size-[45%]", entrar)} strokeWidth={3} /> :
    estado === "feita" ? <Check key="check" className={cn("size-[45%]", entrar)} strokeWidth={3} /> :
    estado === "aguardando" ? <Clock key="relogio" className={cn("size-[45%]", entrar)} strokeWidth={2.5} /> :
    estado === "desabilitada" ? <Lock key="cadeado" className="size-[42%]" strokeWidth={2.5} /> :
    icone ? <span className="flex size-[45%] items-center justify-center [&_svg]:size-full">{icone}</span> :
    numero(indice);
  const marcador = (
    <span
      aria-hidden
      data-estado={estado}
      className={cn(
        "relative z-10 flex shrink-0 items-center justify-center rounded-full border-2 font-extrabold tabular-nums",
        "transition-[background-color,border-color,color,box-shadow,scale] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none",
        corDoMarcador[estado],
        tamanho,
        clicavel && contornoNoHover[estado],
        estado === "atual" && pulsoDaAtual,
        timeline && estado === "atual" && "scale-110 shadow-[var(--shadow-md)] delay-[var(--duration-slow)] duration-[var(--duration-slow)] ease-[var(--ease-back)] motion-reduce:scale-100",
      )}
    >
      {conteudo}
    </span>
  );
  return marcador;
}

/** "auto": antes da medida (regra por largura do Stepper); "completo": todos os nomes cabem; "compacto": só marcadores. */
type Modo = "auto" | "completo" | "compacto";

/* Classes de cada modo. No "auto", a regra é a container query do próprio Stepper (nomes a partir de 40rem). */
const porModo = {
  cabecalho: { auto: "@min-[40rem]/stepper:hidden", completo: "hidden", compacto: "" },
  nome: { auto: "hidden @min-[40rem]/stepper:flex", completo: "flex", compacto: "hidden" },
  marcador: {
    auto: "size-8 text-label @min-[40rem]/stepper:size-10 @min-[40rem]/stepper:text-body-sm",
    completo: "size-10 text-body-sm",
    compacto: "size-8 text-label",
  },
  item: { auto: "pb-4 pt-1 @min-[40rem]/stepper:pb-5 @min-[40rem]/stepper:pt-4", completo: "pb-5 pt-4", compacto: "pb-4 pt-1" },
} as const;

/* Tamanho do nome: maior quando o Stepper tem 60rem ou mais (no lugar do antigo lg: da tela). */
const nomeTexto = "text-body font-bold leading-tight @min-[60rem]/stepper:text-subtitle";

/** Mede se todas as etapas cabem lado a lado com a mesma largura (a da etapa mais larga). */
function useModo(navRef: React.RefObject<HTMLElement | null>, medidaRef: React.RefObject<HTMLOListElement | null>, chave: string, ativo: boolean) {
  const [modo, setModo] = React.useState<Modo>("auto");
  useLayoutSeguro(() => {
    const nav = navRef.current;
    const medida = medidaRef.current;
    if (!ativo || !nav || !medida || typeof ResizeObserver === "undefined") return;
    const checar = () => {
      const itens = Array.from(medida.children) as HTMLElement[];
      const maior = itens.reduce((m, el) => Math.max(m, el.getBoundingClientRect().width), 0);
      const largura = nav.getBoundingClientRect().width;
      if (!largura) return;
      setModo(maior * itens.length <= largura + 0.5 ? "completo" : "compacto");
    };
    checar();
    const ro = new ResizeObserver(checar);
    ro.observe(nav);
    ro.observe(medida);
    document.fonts?.ready.then(checar).catch(() => undefined);
    return () => ro.disconnect();
  }, [chave, ativo]);
  return modo;
}

export function Stepper({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, variante = "abas", rotulo = "Etapas", textos, className }: StepperProps) {
  const { tx, estado, clicavel, falado, total } = useEstados({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, textos });
  const corrente = etapas[atual];
  const navRef = React.useRef<HTMLElement>(null);
  const medidaRef = React.useRef<HTMLOListElement>(null);
  const horizontal = variante === "abas" || variante === "icones";
  const chaveDosNomes = variante + etapas.map((e) => `${e.titulo}~${e.detalhe ?? ""}`).join("|");
  const modo = useModo(navRef, medidaRef, chaveDosNomes, horizontal);
  const comMaiuscula = (t: string) => t[0]!.toUpperCase() + t.slice(1);

  /* "Etapa X de N · nome da etapa atual": o cabeçalho do modo compacto. */
  const cabecalho = corrente ? (
    <>
      {tx.etapa} {atual + 1} {tx.de} {total} · <span className="font-semibold text-foreground">{corrente.titulo}</span>
    </>
  ) : (
    <span className="font-semibold text-foreground">{tx.todasConcluidas}</span>
  );

  /* Cada etapa: botão quando reabre (hover muda a cor dos elementos, nunca o fundo), texto quando não. A desabilitada
     nunca é botão: fica com aria-disabled e o cursor de "não permitido". */
  const embrulho = (i: number, classe: string, filhos: React.ReactNode) =>
    clicavel(i) ? (
      <button type="button" onClick={() => onIrPara!(i)} className={cn(classe, foco, "group cursor-pointer")}>
        {filhos}
      </button>
    ) : (
      <span className={cn(classe, estado(i) === "desabilitada" && "cursor-not-allowed")}>{filhos}</span>
    );
  /* Sublinhado da etapa atual: um só, que desliza de uma etapa para a outra (as etapas têm a mesma largura). */
  const sublinhado = atual >= 0 && atual < total && (
    <li aria-hidden data-slot="stepper-sublinhado" className="pointer-events-none absolute -bottom-px h-1 rounded-full bg-primary transition-[left] duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:transition-none" style={{ left: `${(atual * 100) / total}%`, width: `${100 / total}%` }} />
  );
  /* aria-disabled vai no item da lista da etapa desabilitada. */
  const desab = (e: Estado) => (e === "desabilitada" ? true : undefined);
  if (variante === "barra") {
    /* Percentual do fluxo: as etapas já preenchidas (feitas, com algo a corrigir ou em análise) sobre o total. Fica à
       direita, no lugar da próxima etapa: curto, nunca encosta no nome da etapa, mesmo quando ele é longo. */
    const preenchidas = etapas.filter((_, i) => ["feita", "atencao", "aguardando"].includes(estado(i))).length;
    const percentual = total > 0 ? Math.round((preenchidas / total) * 100) : 0;
    return (
      <nav aria-label={rotulo} data-slot="stepper" data-variante="barra" className={cn("@container/stepper w-full", className)}>
        <div aria-hidden className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {corrente ? `${tx.etapa} ${atual + 1} ${tx.de} ${total}` : tx.todasConcluidas}
            </p>
            {corrente && <p key={atual} className="mt-1 text-subtitle font-bold leading-tight text-foreground animate-in fade-in slide-in-from-bottom-1 duration-[var(--duration-normal)] motion-reduce:animate-none">{corrente.titulo}</p>}
          </div>
          <p data-slot="stepper-percentual" className="shrink-0 text-body-sm text-muted-foreground">
            <span className="font-semibold tabular-nums text-foreground">{percentual}%</span> {tx.concluidoPercentual}
          </p>
        </div>
        <ol className="mt-3 grid gap-1 py-2" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {etapas.map((_, i) => {
            const e = estado(i);
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} aria-disabled={desab(e)} className="relative h-2 rounded-full bg-secondary">
                {/* Cada parte na cor do estado, sem ícone: verde claro (feita), rosa claro (precisa de atenção), âmbar
                    claro (aguardando), a primária cheia com o pulso (atual), azul claro (próxima) e cinza claro
                    (desabilitada). A atual se acende depois que a anterior termina, como a Timeline. */}
                <span
                  aria-hidden
                  data-estado={e}
                  className={cn(
                    "absolute inset-0 origin-left rounded-full",
                    linhaAnimada,
                    tomDaBarra[e],
                    e === "atual" ? cn("scale-x-100 delay-[var(--duration-slow)]", pulsoDaAtual) : "scale-x-100",
                  )}
                />
                <span className="sr-only">{falado(i)}</span>
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }

  if (variante === "vertical") {
    return (
      <nav aria-label={rotulo} data-slot="stepper" data-variante="vertical" className={cn("w-full", className)}>
        <ol className="relative flex flex-col">
          {etapas.map((et, i) => {
            const e = estado(i);
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} aria-disabled={desab(e)} className="relative pb-2 last:pb-0">
                {/* Linha que liga este marcador ao seguinte: cinza claro, de um tom só, do pé deste marcador (12 px de
                    margem + 40 px) até o topo do próximo, com 4 px de folga em cada ponta. Não muda de cor. */}
                {i < total - 1 && (
                  <span aria-hidden data-slot="stepper-ligacao" className="absolute left-8 top-14 -bottom-2 w-0.5 -translate-x-1/2 rounded-full bg-border" />
                )}
                {embrulho(
                  i,
                  "relative flex w-full items-start gap-4 rounded-lg p-3 text-left",
                  <>
                    <Marcador estado={e} indice={i} icone={et.icone} comCheck tamanho="size-10 text-body-sm" clicavel={clicavel(i)} timeline />
                    <span aria-hidden className="flex min-w-0 flex-col pt-2">
                      <span className={cn("text-body leading-tight", corDoNome(e), clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {et.descricao && <span className="mt-1 text-label font-light leading-snug text-muted-foreground">{et.descricao}</span>}
                      {comMensagem(e) && <MensagemDoEstado estado={e} nome={comMaiuscula(tx[e])} contexto={et.contexto} />}
                    </span>
                    <span className="sr-only">{falado(i)}</span>
                  </>,
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }

  const icones = variante === "icones";
  return (
    <nav ref={navRef} aria-label={rotulo} data-slot="stepper" data-variante={variante} data-modo={modo} className={cn("@container/stepper relative w-full", className)}>
      {/* Medida invisível: cada etapa com o nome inteiro, no tamanho do modo completo. */}
      <div aria-hidden className="pointer-events-none invisible absolute inset-x-0 top-0 h-0 overflow-hidden">
        <ol ref={medidaRef} className="flex w-max">
          {etapas.map((e, i) =>
            icones ? (
              <li key={i} className="flex w-max flex-col items-center whitespace-nowrap px-2">
                <span className="text-body-sm font-semibold">{e.titulo}</span>
                {e.detalhe && <span className="text-label">{e.detalhe}</span>}
              </li>
            ) : (
              <li key={i} className="flex w-max items-center gap-3 whitespace-nowrap px-2">
                <span className="size-10 shrink-0" />
                <span className="flex flex-col">
                  <span className={nomeTexto}>{e.titulo}</span>
                  {e.detalhe && <span className="text-label">{e.detalhe}</span>}
                  <span className="text-caption uppercase tracking-[0.06em]">Etapa {i + 1}</span>
                </span>
              </li>
            ),
          )}
        </ol>
      </div>
      {/* Sem espaço para os nomes: "Etapa X de N" e o nome da etapa atual. */}
      <p className={cn("mb-3 text-body-sm text-muted-foreground", porModo.cabecalho[modo])} aria-hidden>
        {cabecalho}
      </p>
      {icones ? (
        <ol className="relative grid border-b border-border" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {etapas.map((et, i) => {
            const e = estado(i);
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} aria-disabled={desab(e)} className="relative flex min-w-0 justify-center">
                {embrulho(
                  i,
                  /* Compacto: 4 px acima do marcador de 32 px, para o alvo de toque de 44 px terminar 8 px abaixo dele (o
                     espaço até o conteúdo fica no grid de 8). */
                  cn("relative flex min-h-11 w-full min-w-0 flex-col items-center rounded-lg px-1 pb-4", modo === "compacto" ? "pt-1" : modo === "completo" ? "pt-0" : "pt-1 @min-[40rem]/stepper:pt-0"),
                  <>
                    <Marcador
                      estado={e}
                      indice={i}
                      icone={et.icone}
                      comCheck
                      clicavel={clicavel(i)}
                      timeline
                      tamanho={modo === "compacto" ? "size-8" : modo === "completo" ? "size-12" : "size-8 @min-[40rem]/stepper:size-12"}
                    />
                    <span aria-hidden className={cn("mt-3 min-w-0 flex-col items-center text-center", porModo.nome[modo])}>
                      <span className={cn("text-body-sm leading-tight", corDoNome(e), clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {et.detalhe && <span className="mt-1 text-label text-muted-foreground">{et.detalhe}</span>}
                    </span>
                    <span className="sr-only">{falado(i)}</span>
                  </>,
                )}
              </li>
            );
          })}
          {sublinhado}
        </ol>
      ) : (
        <ol className="relative grid border-b border-border" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {etapas.map((et, i) => {
            const e = estado(i);
            return (
              <li key={i} className="flex min-w-0" aria-current={e === "atual" ? "step" : undefined} aria-disabled={desab(e)}>
                {embrulho(
                  i,
                  cn("relative flex min-h-11 w-full min-w-0 items-center justify-center gap-3 rounded-t-md px-2", porModo.item[modo]),
                  <>
                    <Marcador estado={e} indice={i} tamanho={porModo.marcador[modo]} clicavel={clicavel(i)} />
                    <span aria-hidden data-slot="stepper-nome" className={cn("min-w-0 flex-col text-left", porModo.nome[modo])}>
                      <span className={cn("whitespace-nowrap", nomeTexto, e === "atual" ? "text-foreground" : e === "desabilitada" ? "text-disabled-foreground" : "text-muted-foreground", clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {et.detalhe && <span className="whitespace-nowrap text-label font-medium text-muted-foreground">{et.detalhe}</span>}
                      <span className={cn("mt-1 whitespace-nowrap text-caption font-medium uppercase tracking-[0.06em]", e === "desabilitada" ? "text-disabled-foreground" : "text-muted-foreground")}>{tx.etapa} {i + 1}</span>
                    </span>
                    <span className="sr-only">{falado(i)}</span>
                  </>,
                )}
              </li>
            );
          })}
          {sublinhado}
        </ol>
      )}
    </nav>
  );
}

/* ── Acordeão ───────────────────────────────────────────────────────── */
export type StepperAcordeaoAcoes = {
  /** Volta para a etapa anterior. Sem esta função, "Voltar" não aparece (por exemplo, na primeira etapa). */
  onVoltar?: () => void;
  /** Salva a etapa e segue. Com `formulario`, "Salvar" envia esse formulário (type="submit"). */
  onSalvar?: () => void;
  /** id do formulário da etapa: "Salvar" passa a enviá-lo, e o Enter nos campos também funciona. */
  formulario?: string;
  /** Texto do botão de salvar na etapa atual (padrão: textos.salvar, "Salvar"); por exemplo, "Enviar" na última. */
  rotuloSalvar?: string;
};

export type StepperAcordeaoProps = Omit<StepperProps, "variante"> & {
  /** Conteúdo da etapa atual (os campos). Só a atual fica aberta. */
  children: React.ReactNode;
  /** Voltar e Salvar no rodapé da etapa atual. Sem esta propriedade, o rodapé não aparece. */
  acoes?: StepperAcordeaoAcoes;
  /** Nível do título de cada etapa (padrão 3). */
  nivel?: 2 | 3 | 4;
};

/** Linha divisória dentro do card da etapa: nunca encosta na borda. */
const divisorDaEtapa = "mx-4 block h-px bg-border @min-[40rem]/etapa:mx-6";

/**
 * StepperAcordeao: todas as etapas numa página só, uma embaixo da outra, como um checkout. Cada etapa é um card.
 * - Fechada, a etapa mostra sempre o título e a descrição curta (nunca os dados preenchidos), sem chevron.
 * - A etapa atual fica sempre aberta, com os campos e, no rodapé, Voltar e Salvar (`acoes`).
 * - As etapas já preenchidas (feita, com atenção e aguardando) mostram "Editar", com o ícone de lápis: é o único jeito
 *   de voltar a elas, e a etapa aberta passa a ser a atual. As próximas e as bloqueadas não têm ação.
 * - Com atenção e aguardando, o Alerta compacto (ui/alert, tamanho "compacto"), sem ícone e sem o "x" de fechar, com o
 *   nome do estado e o contexto breve (`contexto` da etapa). Ele não fecha: some quando o problema é resolvido.
 * - Voltar e Salvar: as Ações do card em links no celular (ui/acoes-do-card, `linksNoCelular`). "Editar" e "Voltar"
 *   usam o LinkDaAcao.
 * Largo (do card de 640 px em diante): "Editar" à direita, na linha do título; o alerta alinhado ao título; "Voltar" em
 * link, com o chevron para a esquerda, e "Salvar" na pílula, juntos no canto inferior direito, sem linha acima deles.
 * Estreito (celular): "Editar" centralizado embaixo (depois de uma linha divisória quando não há alerta); "Voltar" e
 * "Salvar" em links no rodapé, depois de uma linha divisória.
 * As linhas divisórias dentro do card nunca encostam na borda. A cada troca de etapa, o foco vai para o título da etapa
 * aberta.
 */
export function StepperAcordeao({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, rotulo = "Etapas", textos, acoes, nivel = 3, children, className }: StepperAcordeaoProps) {
  const { tx, estado, clicavel, falado } = useEstados({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, textos });
  const tituloRef = React.useRef<HTMLHeadingElement>(null);
  const primeira = React.useRef(true);
  React.useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    tituloRef.current?.focus({ preventScroll: true });
    tituloRef.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [atual]);
  const Titulo = `h${nivel}` as "h3";
  const botaoEditar = (i: number, titulo: string, classe?: string) => (
    <LinkDaAcao onClick={() => onIrPara!(i)} className={classe}>
      <Pencil aria-hidden />
      {tx.editar}
      <span className="sr-only"> {titulo.toLowerCase()}</span>
    </LinkDaAcao>
  );
  const rodape = acoes && {
    principal: { rotulo: acoes.rotuloSalvar ?? tx.salvar, onClick: acoes.onSalvar, ...(acoes.formulario ? { type: "submit" as const, form: acoes.formulario } : {}) },
    secundaria: acoes.onVoltar ? { rotulo: tx.voltar, onClick: acoes.onVoltar, icone: <ChevronLeft aria-hidden /> } : undefined,
  };
  return (
    <nav aria-label={rotulo} data-slot="stepper-acordeao" className={cn("w-full", className)}>
      <ol className="flex flex-col gap-3">
        {etapas.map((et, i) => {
          const e = estado(i);
          const aberta = e === "atual";
          const comCaixa = e === "atencao" || e === "aguardando";
          const pode = clicavel(i);
          return (
            <li
              key={i}
              aria-current={aberta ? "step" : undefined}
              className={cn(
                "@container/etapa min-w-0 rounded-xl border bg-card transition-[border-color,box-shadow] duration-[var(--duration-normal)] motion-reduce:transition-none",
                aberta ? "border-border-strong shadow-[var(--shadow-sm)]" : "border-border",
              )}
            >
              <div className={cn("px-4 pt-4 @min-[40rem]/etapa:pb-4 @min-[40rem]/etapa:pl-6 @min-[40rem]/etapa:pr-4", pode && comCaixa ? "pb-2" : "pb-4")}>
                <div className="flex items-center gap-4">
                  <Marcador estado={e} indice={i} icone={et.icone} comCheck tamanho="size-10 text-body-sm" />
                  <div className="min-w-0 flex-1">
                    <Titulo ref={aberta ? tituloRef : undefined} tabIndex={aberta ? -1 : undefined} className={cn("text-body leading-tight outline-none", aberta ? "font-bold text-foreground" : e === "pendente" ? "font-semibold text-muted-foreground" : e === "desabilitada" ? "font-semibold text-disabled-foreground" : "font-semibold text-foreground")}>
                      <span className="sr-only">{falado(i, true)}</span>
                      <span aria-hidden>{et.titulo}</span>
                    </Titulo>
                    {et.descricao && <p aria-hidden className={cn("mt-1 text-body-sm", e === "desabilitada" ? "text-disabled-foreground" : "text-muted-foreground")}>{et.descricao}</p>}
                  </div>
                  {/* Largo: "Editar" na linha do título. */}
                  {pode && botaoEditar(i, et.titulo, "hidden @min-[40rem]/etapa:inline-flex")}
                </div>
                {comCaixa && (
                  /* O texto fica fora da leitura: o leitor de tela já ouve o estado e o contexto no título da etapa. */
                  <Alert aria-hidden role={undefined} tom={e === "atencao" ? "erro" : "aviso"} ocultarIconeNoCelular className="mt-4 @min-[40rem]/etapa:ml-14 @min-[40rem]/etapa:w-auto">
                    <AlertTitle>{tx[e][0]!.toUpperCase() + tx[e].slice(1)}.</AlertTitle>
                    {et.contexto && <AlertDescription>{et.contexto}</AlertDescription>}
                  </Alert>
                )}
              </div>
              {/* Estreito: "Editar" centralizado embaixo; sem caixa, depois de uma linha divisória. */}
              {pode && (
                <div className="@min-[40rem]/etapa:hidden">
                  {!comCaixa && <span aria-hidden className={divisorDaEtapa} />}
                  <div className={cn("flex justify-center px-4 pb-3", comCaixa ? "pt-0" : "pt-2")}>{botaoEditar(i, et.titulo)}</div>
                </div>
              )}
              {aberta && (
                <div key={atual} className="animate-in fade-in slide-in-from-top-2 duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:animate-none">
                  <span aria-hidden className={divisorDaEtapa} />
                  {children}
                  {rodape && <AcoesDoCard linksNoCelular={rodape} />}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
