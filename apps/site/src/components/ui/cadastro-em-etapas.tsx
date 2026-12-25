"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, XCircle } from "lucide-react";
import { cn, semViuvas } from "./utils";
import { Button } from "./button";
import { Stepper, type StepperEtapa, type StepperVariante } from "./stepper";
import { Progress } from "./progress";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { IconeComBase } from "./painel-dados";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";
import { Campo, AnuncioDeErros, type ErroDoResumo } from "./campo";
import { useSobreposicaoCompacta } from "./sobreposicao";

/**
 * Cadastro em etapas (trazido do FindLook Design System: mesmos nomes e mesma API; só as peças gerais,
 * sem formulários de um produto). Serve a um cadastro de parceiro e a qualquer formulário longo:
 * - MolduraDoCadastro: card com o Stepper do DS no topo (abas, ícones ou barra) ou numa coluna à esquerda (vertical).
 *   Com mais de 5 etapas, o Stepper dá lugar à Barra de progresso do DS (Progress), com o nome da etapa em cima e
 *   "Etapa X de N" embaixo dele no celular (à direita, na mesma linha, no computador); o trilho da barra fica cinza
 *   claro até começar a ser preenchido. Em qualquer variante: muitas etapas lado a lado ficam apertadas e difíceis de ler.
 * - EtapaDoCadastro: título só para leitores de tela (o nome da etapa aparece no Stepper; o título recebe o foco a
 *   cada etapa), explicação, aviso de campos obrigatórios, erro geral,
 *   formulário, coluna lateral e a barra de ações presa ao pé. Os erros dos campos aparecem só embaixo de cada campo,
 *   mesmo com 2 ou mais, sem resumo no topo; ao Continuar, o foco vai para o primeiro campo com erro (irAoPrimeiroErro).
 * - BarraDaEtapa: Voltar (secundário) e Continuar (principal), juntos no canto inferior direito, com estado
 *   "carregando"; presa ao pé da tela (respeitando a área segura do celular) quando o formulário é mais alto que a tela.
 * - LateralDaEtapa: ícone na base (IconeComBase, tom marca), título, explicação e um destaque num Alerta do DS.
 * - ListaDeRevisao, BlocoDeRevisao e LinhaDeDado: o resumo da etapa Revisão, em blocos que abrem e fecham, com Editar
 *   para voltar à etapa. LinhaDeDado também serve sozinha, dentro de um <dl>, para qualquer par rótulo e valor.
 * - CampoDoCadastro: o mesmo Campo do DS (ui/campo.tsx), com o nome usado no DS FindLook.
 *
 * Responsivo pela largura do próprio cadastro (container queries), não pela tela: a lateral só fica ao lado do
 * formulário quando a etapa tem 56rem (896 px) ou mais; antes disso, desce para baixo do formulário.
 * Só apresentação: nenhum componente grava dados.
 */

const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** O Campo do DS com o nome usado no DS FindLook. */
const CampoDoCadastro = Campo;

/* ── Cadastro em etapas ──────────────────────────────────────────── */
type MolduraDoCadastroProps = {
  etapas: StepperEtapa[];
  atual: number;
  concluidas?: number[];
  /** Etapas feitas com algo a corrigir (marcador vermelho com "!"). */
  comAtencao?: number[];
  /** Etapas que esperam algo que não depende da pessoa (marcador âmbar com relógio). */
  aguardando?: number[];
  /** Etapas que a pessoa não pode abrir agora (marcador cinza com cadeado). */
  desabilitadas?: number[];
  onIrPara?: (indice: number) => void;
  rotulo?: string;
  /**
   * Desenho do Stepper (padrão "abas"). "vertical": a lista de etapas fica numa coluna à esquerda, presa no topo ao
   * rolar, quando o cadastro tem 56rem (896 px) ou mais; abaixo disso, vira a barra de progresso no topo.
   */
  variante?: StepperVariante;
  /** Título curto acima da lista vertical (por exemplo, "Cadastro"). */
  tituloDaLista?: string;
  /**
   * Avisos da etapa (AlertaComAcao de erro ou de aviso, com onFechar), na área de conteúdo, acima do título. Ficam na
   * moldura, fora da etapa: continuam no lugar nas etapas seguintes, sem piscar nem ser anunciados de novo, até a
   * pessoa fechar.
   */
  aviso?: React.ReactNode;
  /**
   * Dentro de uma janela (Sobreposição ou SidePanel): sem a borda do card, que a janela já faz esse papel. Com mais de 5
   * etapas, o progresso sai da moldura e vai para o cabeçalho da janela (ProgressoDoCadastro), que encolhe ao rolar. A
   * etapa ocupa o corpo todo da janela e a barra de botões fica no pé dela, mesmo com poucos campos.
   */
  dentroDeJanela?: boolean;
  children: React.ReactNode;
  className?: string;
};

function MolduraDoCadastro({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, rotulo = "Etapas do cadastro", variante = "abas", tituloDaLista, aviso, dentroDeJanela = false, children, className }: MolduraDoCadastroProps) {
  const caixa = dentroDeJanela ? "@container/moldura flex min-w-0 flex-1 flex-col" : "@container/moldura min-w-0 rounded-xl border border-border bg-card";
  const janela = dentroDeJanela ? "" : undefined;
  const comuns = { etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, rotulo };
  /* Área de conteúdo: os avisos (se houver) e a etapa. Os avisos usam o mesmo respiro lateral da etapa. */
  const conteudo = (
    <div data-slot="conteudo-do-cadastro" className={cn("@container/conteudo min-w-0", dentroDeJanela && "flex flex-1 flex-col")}>
      {aviso && (
        <div data-slot="avisos-da-etapa" className="space-y-4 px-4 pt-6 @min-[40rem]/conteudo:px-8 @min-[40rem]/conteudo:pt-8">
          {aviso}
        </div>
      )}
      {children}
    </div>
  );
  /* Mais de 5 etapas: a Barra de progresso do DS (Progress) no lugar do Stepper, em qualquer variante. Em cima, "Etapa X
     de N" e o nome da etapa atual; a barra enche conforme as etapas já preenchidas (feitas, com algo a corrigir ou em
     análise), como na pesquisa em etapas. */
  if (etapas.length > 5) {
    return (
      <div data-slot="moldura-do-cadastro" data-janela={janela} data-variante="progresso" className={cn(caixa, className)}>
        {!dentroDeJanela && (
          <div className="px-4 pt-6 @min-[40rem]/moldura:px-8 @min-[40rem]/moldura:pt-8">
            <ProgressoDoCadastro etapas={etapas} atual={atual} concluidas={concluidas} comAtencao={comAtencao} aguardando={aguardando} rotulo={rotulo} />
          </div>
        )}
        {conteudo}
      </div>
    );
  }
  if (variante === "vertical") {
    return (
      <div data-slot="moldura-do-cadastro" data-janela={janela} data-variante="vertical" className={cn(caixa, className)}>
        <div className="@min-[56rem]/moldura:grid @min-[56rem]/moldura:grid-cols-[18rem_minmax(0,1fr)]">
          <div data-slot="lista-de-etapas" className="hidden border-r border-border p-6 @min-[56rem]/moldura:block">
            <div className="sticky top-6">
              {tituloDaLista && <p className="mb-4 px-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{tituloDaLista}</p>}
              <Stepper {...comuns} variante="vertical" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="px-4 pt-6 @min-[40rem]/moldura:px-8 @min-[40rem]/moldura:pt-8 @min-[56rem]/moldura:hidden">
              <Stepper {...comuns} variante="barra" />
            </div>
            {conteudo}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div data-slot="moldura-do-cadastro" data-janela={janela} data-variante={variante} className={cn(caixa, className)}>
      <div className={cn("px-4 pt-6 @min-[40rem]/moldura:px-8", variante === "abas" ? "@min-[40rem]/moldura:pt-4" : "@min-[40rem]/moldura:pt-8")}>
        <Stepper {...comuns} variante={variante} />
      </div>
      {conteudo}
    </div>
  );
}

type ProgressoDoCadastroProps = Pick<MolduraDoCadastroProps, "etapas" | "atual" | "concluidas" | "comAtencao" | "aguardando" | "rotulo"> & { className?: string };

/**
 * Progresso de um cadastro com mais de 5 etapas: o nome da etapa atual, "Etapa X de N" (embaixo do nome no celular e à
 * direita, na mesma linha, a partir de 640 px) e a Barra de progresso do DS, com o trilho cinza claro até começar a ser
 * preenchido. A barra enche conforme as etapas já preenchidas (feitas, com algo a corrigir ou em análise).
 * Fica na MolduraDoCadastro ou, numa janela, no cabeçalho dela (SobreposicaoCabecalho com compactarAoRolar): quando o
 * cabeçalho encolhe, "Etapa X de N" some e ficam o nome da etapa e a barra.
 */
function ProgressoDoCadastro({ etapas, atual, concluidas, comAtencao, aguardando, rotulo = "Etapas do cadastro", className }: ProgressoDoCadastroProps) {
  const compacto = useSobreposicaoCompacta();
  const total = etapas.length;
  const feitas = concluidas ?? etapas.map((_, i) => i).filter((i) => i < atual);
  const preenchidas = new Set([...feitas, ...(comAtencao ?? []), ...(aguardando ?? [])]).size;
  const valor = Math.round((Math.min(preenchidas, total) / total) * 100);
  const corrente = etapas[atual];
  return (
    <div data-slot="progresso-do-cadastro" data-compacto={compacto ? "" : undefined} className={cn("@container/progresso min-w-0", className)}>
      {corrente && (
        <div className="flex flex-col @min-[40rem]/progresso:flex-row @min-[40rem]/progresso:items-baseline @min-[40rem]/progresso:justify-between @min-[40rem]/progresso:gap-4">
          <p key={atual} className={cn("min-w-0 text-body font-bold sm:text-subtitle leading-tight text-foreground animate-in fade-in slide-in-from-bottom-1 duration-[var(--duration-normal)] motion-reduce:animate-none", compacto && "pr-10 sm:pr-8")}>
            {semViuvas(corrente.titulo)}
          </p>
          <div
            aria-hidden={compacto || undefined}
            data-recolhivel=""
            className={cn(
              "grid shrink-0 transition-[grid-template-rows,opacity] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none",
              compacto ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
            )}
          >
            <p className="min-h-0 overflow-hidden pt-1 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground @min-[40rem]/progresso:pt-0">
              Etapa {atual + 1} de {total}
            </p>
          </div>
        </div>
      )}
      <Progress
        value={valor}
        aria-label={rotulo}
        getValueLabel={() => (corrente ? `Etapa ${atual + 1} de ${total}: ${corrente.titulo}` : `${valor}%`)}
        className={cn("bg-disabled transition-[margin] duration-[var(--duration-normal)] motion-reduce:transition-none", compacto ? "mt-3" : "mt-4")}
      />
    </div>
  );
}

type EtapaDoCadastroProps = {
  titulo: string;
  explicacao?: string;
  /** Recebe o foco a cada troca de etapa (leitores de tela anunciam a nova etapa). */
  tituloRef?: React.Ref<HTMLHeadingElement>;
  /**
   * Aviso de campos obrigatórios (omita quando a etapa não tem campos). `true` mostra o texto padrão, "Campo(s)
   * marcado(s) com (*) são obrigatório(s).". Num texto próprio, o asterisco também fica na cor do asterisco dos campos.
   */
  obrigatorios?: string | true;
  /** Erro geral da etapa (por exemplo, falha ao salvar), num Alerta de erro. */
  erro?: React.ReactNode;
  /** Título do alerta de erro: o que aconteceu, curto (por exemplo, "Não foi possível salvar"). Com ele, `erro` vira a
   *  descrição: o que a pessoa pode fazer. É o padrão de todo alerta (título + descrição). */
  tituloDoErro?: React.ReactNode;
  /**
   * Erros dos campos ao Continuar. Na tela, cada erro fica só embaixo do seu campo, mesmo com 2 ou mais (sem resumo no
   * topo); esta lista serve para o leitor de tela ouvir quantos campos conferir (AnuncioDeErros, invisível na tela).
   */
  resumoDeErros?: ErroDoResumo[];
  lateral?: React.ReactNode;
  barra?: React.ReactNode;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  children?: React.ReactNode;
};

/** Texto padrão do aviso de campos obrigatórios. */
const AVISO_DE_OBRIGATORIOS = "Campo(s) marcado(s) com (*) são obrigatório(s).";

/** O asterisco do aviso na mesma cor do asterisco dos campos (Campo e Label); o resto do texto segue cinza. */
function comAsteriscoMarcado(texto: string) {
  const partes = semViuvas(texto).split("*");
  return partes.map((parte, i) => (
    <React.Fragment key={i}>
      {parte}
      {i < partes.length - 1 && <span className="text-primary-text">*</span>}
    </React.Fragment>
  ));
}

/**
 * O aviso de campos obrigatórios sozinho, para usar fora da etapa (por exemplo, no cabeçalho de uma janela, dentro de
 * SobreposicaoRecolhivel). Sem texto, mostra o padrão.
 */
function AvisoDeObrigatorios({ children = AVISO_DE_OBRIGATORIOS, className }: { children?: string; className?: string }) {
  return <p data-slot="aviso-de-obrigatorios" className={cn("text-body-sm leading-5 text-muted-foreground", className)}>{comAsteriscoMarcado(children)}</p>;
}

function EtapaDoCadastro({ titulo, explicacao, tituloRef, obrigatorios, erro, tituloDoErro, resumoDeErros, lateral, barra, onSubmit, children }: EtapaDoCadastroProps) {
  return (
    <form data-slot="etapa-do-cadastro" onSubmit={(e) => (onSubmit ? onSubmit(e) : e.preventDefault())} noValidate className="@container/etapa in-data-[janela]:flex in-data-[janela]:flex-1 in-data-[janela]:flex-col">
      <div
        className={cn(
          "grid content-start gap-8 px-4 pt-6 pb-10 in-data-[janela]:flex-1 in-data-[janela]:pt-0! @min-[40rem]/etapa:px-8 @min-[40rem]/etapa:pt-8",
          lateral && "@min-[56rem]/etapa:grid-cols-[minmax(0,1fr)_minmax(15rem,18rem)] @min-[56rem]/etapa:gap-8",
        )}
      >
        {/* O nome da etapa aparece só no Stepper; aqui o título fica só para leitores de tela (recebe o foco a cada
            troca de etapa). O primeiro item visível (explicação, aviso de obrigatórios ou formulário) não tem margem
            em cima: a distância até o Stepper é a do respiro da etapa (24 px no celular, 32 px do 640 px em diante). */}
        <div className="min-w-0 [&>*:nth-child(2)]:mt-0">
          <h2 ref={tituloRef} tabIndex={-1} className="sr-only">
            {titulo}
          </h2>
          {explicacao && <p className="mt-0 max-w-2xl leading-relaxed text-muted-foreground">{semViuvas(explicacao)}</p>}
          {obrigatorios && <p className="mt-4 text-body-sm leading-5 text-muted-foreground">{comAsteriscoMarcado(obrigatorios === true ? AVISO_DE_OBRIGATORIOS : obrigatorios)}</p>}
          {erro && (
            <Alert variant="error" className="mt-4">
              <XCircle aria-hidden />
              {tituloDoErro && <AlertTitle>{tituloDoErro}</AlertTitle>}
              <AlertDescription>{erro}</AlertDescription>
            </Alert>
          )}
          {resumoDeErros && <AnuncioDeErros quantidade={resumoDeErros.length} />}
          <div className="mt-6">{children}</div>
        </div>
        {lateral}
      </div>
      {barra}
    </form>
  );
}

type BarraDaEtapaProps = {
  onVoltar?: () => void;
  rotuloVoltar?: string;
  rotuloContinuar?: React.ReactNode;
  /** Mostra o carregamento no botão principal (Button carregando: cor do botão esmaecida, giro, sem clique). */
  carregando?: boolean;
  textoCarregando?: string;
  desativado?: boolean;
  /**
   * id do texto que explica o Continuar (por exemplo, "Você revisa tudo antes de publicar" ou o motivo de estar
   * desativado): vira o aria-describedby do botão principal.
   */
  descricaoDoContinuar?: string;
  /** Troca os botões padrão. */
  children?: React.ReactNode;
  className?: string;
};

function BarraDaEtapa({ onVoltar, rotuloVoltar = "Voltar", rotuloContinuar, carregando = false, textoCarregando = "Salvando…", desativado = false, descricaoDoContinuar, children, className }: BarraDaEtapaProps) {
  // Os dois botões ficam juntos no canto inferior direito: Voltar (secundário) e, por último, Continuar (principal).
  // Em espaço estreito (abaixo de 30rem, 480 px: o celular), dividem a linha; quando não cabem (rótulo longo), cada um ocupa a largura toda e o principal fica em
  // cima (nunca passam da borda nem ficam com larguras diferentes).
  const botao = "flex-[1_1_0%] min-w-fit @min-[30rem]/etapa:min-w-40 @min-[30rem]/etapa:flex-none";
  // Presa ao pé da tela quando o formulário é mais alto que a tela: a marca logo depois da barra sai da tela e a barra
  // fica por cima do formulário, que rola por baixo do degradê; ela volta ao lugar quando a pessoa chega ao fim.
  // Desenho: o da barra de ação do painel lateral (classe .ds-painel-lateral__acoes do theme.css): sem linha em cima,
  // uma faixa clara que se dissolve em degradê no conteúdo, com o que rola por baixo desfocado atrás dos botões; só os
  // botões recebem o clique.
  const marcaRef = React.useRef<HTMLDivElement>(null);
  const [presa, setPresa] = React.useState(false);
  React.useEffect(() => {
    const marca = marcaRef.current;
    if (!marca || typeof IntersectionObserver === "undefined") return;
    // A área que rola: a página ou um contêiner com rolagem própria (gaveta, janela, moldura de celular).
    let rolagem: HTMLElement | null = marca.parentElement;
    while (rolagem && !/(auto|scroll)/.test(getComputedStyle(rolagem).overflowY)) rolagem = rolagem.parentElement;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        const fundo = e.rootBounds?.bottom ?? window.innerHeight;
        setPresa(!e.isIntersecting && e.boundingClientRect.top >= fundo - 1);
      },
      { root: rolagem },
    );
    io.observe(marca);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <div
        data-slot="barra-da-etapa"
        data-presa={presa || undefined}
        className={cn(
          "ds-painel-lateral__acoes sticky bottom-0 z-20 flex flex-wrap-reverse justify-end gap-3 rounded-b-xl px-4 pb-[max(var(--space-3),env(safe-area-inset-bottom))] data-[presa]:rounded-b-none in-data-[janela]:rounded-b-none @min-[40rem]/etapa:px-8",
          className,
        )}
      >
        {children ?? (
          <>
            {onVoltar && (
              <Button type="button" variant="secondary" size="lg" className={botao} onClick={onVoltar}>
                <ArrowLeft aria-hidden /> {rotuloVoltar}
              </Button>
            )}
            {/* Carregando = o Button carregando: na cor do botão, um pouco esmaecido, com o giro; nunca o cinza de desativado. */}
            <Button type="submit" size="lg" className={botao} disabled={desativado} carregando={carregando} textoCarregando={textoCarregando} aria-describedby={descricaoDoContinuar}>
              {rotuloContinuar ?? (
                <>
                  Continuar <ArrowRight aria-hidden />
                </>
              )}
            </Button>
          </>
        )}
      </div>
      <div ref={marcaRef} aria-hidden data-slot="barra-da-etapa-marca" className="h-px" />
    </>
  );
}

/* O destaque é um Alerta do design system: info (padrão; "marca" também vira info, o Alerta não tem tom de marca) ou aviso. */
const TONS_LATERAL = { info: "info", marca: "info", aviso: "warning" } as const;

type LateralDaEtapaProps = {
  icone: React.ReactNode;
  titulo: string;
  paragrafos?: string[];
  destaque?: string;
  tom?: keyof typeof TONS_LATERAL;
  /** Ícone do Alerta (lucide). Sem ele, o Alerta fica sem ícone, o recomendado na coluna lateral: o texto ganha a
      largura toda (com ícone, numa lateral de 18rem, sobram cerca de 130 px para o texto). */
  iconeDestaque?: React.ReactElement;
  className?: string;
};

function LateralDaEtapa({ icone, titulo, paragrafos = [], destaque, tom = "info", iconeDestaque, className }: LateralDaEtapaProps) {
  const id = React.useId();
  return (
    <aside data-slot="lateral-da-etapa" aria-labelledby={id} className={cn("@container/lateral min-w-0 self-start rounded-xl border border-border bg-card p-5 @min-[56rem]/etapa:p-6", className)}>
      <IconeComBase tom="informativo" tamanho="lg">{icone}</IconeComBase>
      <h3 id={id} className="mt-4 text-subtitle font-bold tracking-[-0.01em] text-foreground">{titulo}</h3>
      {paragrafos.map((p) => (
        <p key={p} className="mt-2 text-body-sm leading-relaxed text-muted-foreground">{p}</p>
      ))}
      {destaque && (
        <Alert variant={TONS_LATERAL[tom]} role="note" className="mt-4">
          {iconeDestaque}
          <AlertDescription>{destaque}</AlertDescription>
        </Alert>
      )}
    </aside>
  );
}

/* ── Revisão ─────────────────────────────────────────────────────── */
function ListaDeRevisao({ children, valoresAbertos, className }: { children: React.ReactNode; valoresAbertos?: string[]; className?: string }) {
  return (
    <Accordion type="multiple" defaultValue={valoresAbertos} className={cn("space-y-3", className)}>
      {children}
    </Accordion>
  );
}

type BlocoDeRevisaoProps = {
  valor: string;
  /** Título do bloco, por exemplo "02 · Dados da loja". */
  titulo: string;
  /** Nome da etapa, lido junto com Editar ("Editar dados da loja"). */
  nomeEtapa?: string;
  /** Partes do resumo mostrado com o bloco fechado (as vazias são ignoradas). */
  resumo?: (string | false | null | undefined)[];
  onEditar?: () => void;
  rotuloEditar?: string;
  /** Conteúdo depois da lista de dados (por exemplo, os recursos do plano). */
  depois?: React.ReactNode;
  children: React.ReactNode;
};

function BlocoDeRevisao({ valor, titulo, nomeEtapa, resumo = [], onEditar, rotuloEditar = "Editar", depois, children }: BlocoDeRevisaoProps) {
  const texto = resumo.filter(Boolean).join(" · ");
  return (
    <AccordionItem value={valor} data-slot="bloco-de-revisao" className="@container/revisao rounded-lg border border-border px-5 last:border-b">
      <AccordionTrigger className="min-w-0 items-center py-4 hover:no-underline [&>svg]:size-5 [&>svg]:text-primary-text">
        <span className="min-w-0">
          <span className="block text-body font-bold text-foreground">{titulo}</span>
          {texto && <span className="mt-1 block truncate text-body-sm leading-5 font-normal text-muted-foreground">{texto}</span>}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <dl className="grid gap-x-6 gap-y-3 text-body-sm leading-5 @min-[30rem]/revisao:grid-cols-2">{children}</dl>
        {depois}
        {onEditar && (
          <button type="button" onClick={onEditar} className={cn("mt-4 rounded-sm text-body-sm leading-5 font-semibold text-primary-text underline underline-offset-4", foco)}>
            {rotuloEditar}
            {nomeEtapa && <span className="sr-only"> {nomeEtapa.toLowerCase()}</span>}
          </button>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}

function LinhaDeDado({ rotulo, valor, vazio = "Não informado", className }: { rotulo: string; valor?: React.ReactNode; vazio?: string; className?: string }) {
  return (
    <div data-slot="linha-de-dado" className={cn("min-w-0", className)}>
      <dt className="text-label text-muted-foreground">{rotulo}</dt>
      <dd className="break-words font-medium text-foreground">{valor || vazio}</dd>
    </div>
  );
}

export {
  CampoDoCadastro, MolduraDoCadastro, ProgressoDoCadastro, AvisoDeObrigatorios, EtapaDoCadastro, BarraDaEtapa, LateralDaEtapa, ListaDeRevisao, BlocoDeRevisao, LinhaDeDado,
};
export type { MolduraDoCadastroProps, ProgressoDoCadastroProps, EtapaDoCadastroProps, BarraDaEtapaProps, LateralDaEtapaProps, BlocoDeRevisaoProps };
