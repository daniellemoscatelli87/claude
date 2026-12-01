"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "./utils";
import { Heading } from "./heading";
import { abasSublinhadas } from "./tabs";
import { Button } from "./button";
import { Trilha, type ItemDaTrilha } from "./breadcrumb";
import { BotaoMaisAcoes, type AcaoDaLista } from "./mais-acoes";

/**
 * Cabeçalho da página (CabecalhoDaPagina): o cabeçalho único das telas administrativas, o mesmo componente e a mesma
 * API nos dois design systems; só os tokens mudam. Um componente modular: só o título é obrigatório, e cada parte que
 * falta sai sem deixar espaço vazio. Fica fora de qualquer card, direto no fundo da página; o conteúdo vem embaixo.
 *
 * Partes, nesta ordem, no computador (a partir de 1280 px de tela):
 *  1. linha de navegação e ações: trilha (Trilha do DS) à esquerda e ações da página à direita, centralizadas na
 *     altura. A trilha aparece sempre: numa página de primeiro nível, a área (ou o início) e a página atual
 *     ("Painel › Peças"). O último nível tem sempre o mesmo nome do título da página: o componente usa o título
 *     (sem o destaque) no lugar do rótulo do último item. Sem a prop trilha, mostra só a página atual (o título),
 *     para a linha nunca ficar vazia. A trilha mostra no máximo 3 níveis (os anteriores ficam no "…", um menu) e fica a
 *     pelo menos 60 px dos botões. Trilha e ações dividem sempre a mesma linha: as ações nunca descem. Quando falta
 *     espaço, primeiro "Mais ações" vira só os três pontinhos (mesmo nome e a dica "Mais ações"); depois a trilha
 *     encolhe, de 3 para 2 e para 1 nível (os anteriores vão para o "…"); se nem 1 nível couber com as ações, o
 *     cabeçalho passa ao desenho compacto do celular e do tablet ("voltar" e a barra de ações no pé da tela), pela
 *     largura que sobra, e não só pela largura da tela;
 *  2. pré-título (preTitulo): saudação, nome do módulo ou categoria, menor que o título, na cor da marca;
 *  3. título (Heading tamanho "page", h1): quebra de linha natural, nunca reticências; o trecho entre ** ** fica na cor
 *     da marca. Usa a largura toda, porque as ações ficam na linha de cima;
 *  4. descrição: texto secundário, várias linhas, no máximo cerca de 65 caracteres por linha;
 *  5. abas da página (AbasDaPagina): só as sublinhadas, alinhadas à esquerda, na largura toda, com a linha divisória.
 *
 * Ações (no máximo dois botões): acaoPrincipal (botão cheio, na ponta direita), acaoSecundaria (botão secundário, à
 * esquerda da principal) e maisAcoes (o BotaoMaisAcoes do DS, ui/mais-acoes.tsx, que abre a janela de ações no
 * estilo da busca). Com principal, secundária e mais ações, a secundária entra no topo da lista, para nunca passar de
 * dois botões. Ações destrutivas ficam por último e pedem confirmação (confirmacao). Sem ações complementares, o botão
 * não aparece. A trilha é a Trilha do DS (ui/breadcrumb.tsx).
 *
 * Celular e tablet (abaixo de 1280 px de tela, ou quando nem 1 nível da trilha cabe com as ações): a trilha vira "voltar" (seta para a página de cima e o nome da página
 * atual; numa página sem página de cima, só o nome da página
 * atual); as abas rolam para o lado quando não cabem, com a aba ativa sempre à vista; as ações vão para uma barra
 * flutuante no pé da tela: o botão redondo de mais ações e a ação principal em pílula. No tablet (768 a 1279 px), os
 * dois à direita; no celular (abaixo de 768 px), a barra ocupa a largura toda: o botão redondo à esquerda e a pílula
 * crescendo até a borda direita.
 * A barra respeita a área segura do aparelho e reserva espaço no fim da rolagem, para não cobrir o conteúdo.
 *
 * A barra é desenhada no fim do <body> (portal); dentro de um elemento marcado com data-destino-da-barra (moldura de
 * demonstração), vai para ele, e essa moldura precisa criar o próprio contexto de posição (contain: layout ou
 * transform), para a barra ficar no pé dela. modo fixa um dos dois desenhos, para demonstrações.
 */

/* ── Tipos ───────────────────────────────────────────────────── */
type AcaoDaPagina = {
  rotulo: string;
  /** Ícone Lucide antes do texto (decorativo). */
  icone?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  desabilitada?: boolean;
};

/** Ação do menu "Mais ações": o mesmo tipo do BotaoMaisAcoes (ui/mais-acoes.tsx). */
type AcaoDoMenuDaPagina = AcaoDaLista;

type TextosDoCabecalho = {
  /** Nome do botão de mais ações. Padrão: "Mais ações". */
  maisAcoes?: string;
  /** Começo do nome do botão de voltar. Padrão: "Voltar para" (+ nome da página de cima). */
  voltarPara?: string;
  /** Nome da barra de ações do celular. Padrão: "Ações da página". */
  acoesDaPagina?: string;
  cancelar?: string;
  /** Dica do teclado no pé da janela de mais ações (tablet e computador). */
  dicaDaJanela?: string;
  /** Nome da trilha para leitores de tela (padrão: o do Breadcrumb do DS). Dê um nome único se houver mais de uma na página. */
  trilha?: string;
  /** Nome do "…" da trilha, que guarda os níveis anteriores. Padrão: "Níveis anteriores". */
  niveisAnteriores?: string;
};

type CabecalhoDaPaginaProps = {
  /** Título; o trecho entre ** ** fica em destaque, na cor da marca. O único item obrigatório. */
  titulo: string;
  /** Linha curta acima do título, na cor da marca (saudação, módulo, categoria). */
  preTitulo?: React.ReactNode;
  /** Nome antigo de preTitulo (continua funcionando). */
  saudacao?: React.ReactNode;
  descricao?: React.ReactNode;
  /**
   * Trilha: da página mais alta até a atual (a última é a página atual). Passe sempre: numa página de primeiro nível,
   * a área (ou o início) e a página ("Painel › Peças"). O último nível mostra sempre o título da página (sem o
   * destaque), igual ao nome da tela. Sem ela, a trilha mostra só o título. No celular e no tablet, vira "voltar".
   */
  trilha?: ItemDaTrilha[];
  acaoPrincipal?: AcaoDaPagina;
  acaoSecundaria?: AcaoDaPagina;
  /** Ações complementares, no menu "Mais ações". */
  maisAcoes?: AcaoDoMenuDaPagina[];
  /** Forma antiga: ações livres (botões do DS). Prefira acaoPrincipal, acaoSecundaria e maisAcoes. */
  acoes?: React.ReactNode;
  /** Abas da página: use AbasDaPagina. */
  abas?: React.ReactNode;
  /** Componente de link do roteador do produto (ex.: Link do Next.js), para a trilha e as ações com href. */
  componenteDeLink?: React.ElementType;
  /** Ações na barra flutuante no celular e no tablet. Padrão: true. Com false, ficam na linha de cima em toda largura. */
  barraNoCelular?: boolean;
  /** "auto" (padrão) segue a largura da tela; "computador" e "compacto" fixam um desenho, para demonstrações. */
  modo?: "auto" | "computador" | "compacto";
  /** Nível do título (padrão h1; use 2 ou 3 quando já houver um h1 na página). */
  nivel?: 1 | 2 | 3;
  /** Id do título, para aria-labelledby ou para levar o foco a ele ao trocar de página. */
  idDoTitulo?: string;
  textos?: TextosDoCabecalho;
  className?: string;
};

/* ── Largura em que o desenho do computador começa ───────────── */
const MIDIA_COMPACTA = "(max-width: 1279.98px)";

/* Classes por modo (escritas por extenso, para o Tailwind encontrar). */
const SO_COMPUTADOR = { auto: "max-xl:hidden", computador: "", compacto: "hidden" } as const;
const SO_COMPACTO = { auto: "xl:hidden", computador: "hidden", compacto: "" } as const;

// No servidor não existe layout: useEffect lá, useLayoutEffect no navegador.
const useLayoutSeguro = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

function useMovimentoReduzido() {
  const [reduzido, setReduzido] = React.useState(false);
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setReduzido(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return reduzido;
}

function useCompacto(modo: "auto" | "computador" | "compacto") {
  const [compacto, setCompacto] = React.useState(modo === "compacto");
  React.useEffect(() => {
    if (modo !== "auto") { setCompacto(modo === "compacto"); return; }
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(MIDIA_COMPACTA);
    const f = () => setCompacto(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [modo]);
  return compacto;
}

/** Primeiro ancestral com rolagem vertical própria até o destino da barra (ou o body, quando a página rola inteira). */
function areaDeRolagem(el: HTMLElement | null, limite: HTMLElement): HTMLElement | null {
  for (let p = el?.parentElement; p && p !== limite; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === "auto" || oy === "scroll") return p;
  }
  // Na página de verdade, quem rola é a própria página; numa moldura de demonstração sem rolagem, nada a reservar.
  return limite === document.body ? document.body : null;
}

/** Distância mínima entre a trilha e os botões, na linha de cima do computador (60 px). */
const DISTANCIA_DA_TRILHA = 60;

/**
 * Como a linha de cima do computador se ajusta à largura, nesta ordem (as ações nunca descem):
 * 0: tudo inteiro; 1: "Mais ações" só com os três pontinhos; 2: trilha com 2 níveis; 3: trilha com 1 nível;
 * 4: nem assim cabe: desenho compacto ("voltar" e a barra no pé da tela).
 */
type Estagio = 0 | 1 | 2 | 3 | 4;

/* ── Cabeçalho ───────────────────────────────────────────────── */
function CabecalhoDaPagina({
  titulo, preTitulo, saudacao, descricao, trilha, acaoPrincipal, acaoSecundaria, maisAcoes, acoes, abas, componenteDeLink,
  barraNoCelular = true, modo = "auto", nivel = 1, idDoTitulo, textos, className,
}: CabecalhoDaPaginaProps) {
  const tx = { maisAcoes: "Mais ações", voltarPara: "Voltar para", acoesDaPagina: "Ações da página", cancelar: "Cancelar", dicaDaJanela: "↑ ↓ para andar · Enter para escolher · Esc para fechar", ...textos };
  const raiz = React.useRef<HTMLElement>(null);
  const compactoPelaTela = useCompacto(modo);
  const [destino, setDestino] = React.useState<HTMLElement | null>(null);
  const [estagio, setEstagio] = React.useState<Estagio>(0);
  const pre = preTitulo ?? saudacao;

  /* Regra dos dois botões: com principal, secundária e mais ações, a secundária entra no topo do menu. */
  const menu = maisAcoes?.filter(Boolean) ?? [];
  const secundariaNoMenu = !!(acaoPrincipal && acaoSecundaria && menu.length);
  const secundariaVisivel = acaoSecundaria && !secundariaNoMenu ? acaoSecundaria : undefined;
  const itensDoMenu: AcaoDoMenuDaPagina[] = [
    ...(secundariaNoMenu && acaoSecundaria ? [{ rotulo: acaoSecundaria.rotulo, icone: acaoSecundaria.icone, onSelect: acaoSecundaria.onClick, href: acaoSecundaria.href, desabilitada: acaoSecundaria.desabilitada }] : []),
    // Destrutivas sempre por último.
    ...menu.filter((a) => !a.destrutiva),
    ...menu.filter((a) => a.destrutiva),
  ];
  // Na barra flutuante só a principal tem texto: com principal, a secundária vai para o botão redondo, no topo da lista.
  const comoItem = (a: AcaoDaPagina): AcaoDoMenuDaPagina => ({ rotulo: a.rotulo, icone: a.icone, onSelect: a.onClick, href: a.href, desabilitada: a.desabilitada });
  const itensDaBarra: AcaoDoMenuDaPagina[] = acaoPrincipal && secundariaVisivel ? [comoItem(secundariaVisivel), ...itensDoMenu] : itensDoMenu;
  const temEstruturadas = !!(acaoPrincipal || acaoSecundaria || itensDoMenu.length);
  const temAcoes = temEstruturadas || !!acoes;
  const naBarra = barraNoCelular && temEstruturadas;
  // Sem espaço nem para 1 nível da trilha com as ações: o desenho compacto, pela largura que sobra (só no modo "auto";
  // no modo "computador", fixo para demonstrações, a trilha de 1 nível encolhe no lugar, com reticências no fim).
  const compactoPelaLargura = modo === "auto" && naBarra && estagio === 4;
  const compacto = compactoPelaTela || compactoPelaLargura;
  const modoEfetivo = compactoPelaLargura ? "compacto" : modo;
  const maisSoIcone = estagio >= 1;
  const niveis = estagio >= 3 ? 1 : estagio === 2 ? 2 : 3;

  // A barra vai para o fim do <body>, ou para a moldura de demonstração marcada com data-destino-da-barra.
  React.useEffect(() => {
    setDestino((raiz.current?.closest("[data-destino-da-barra]") as HTMLElement | null) ?? document.body);
  }, []);
  const mostrarBarra = naBarra && compacto && !!destino;

  // Espaço no fim da rolagem: a barra (48 px), a distância da base (16 px ou a área segura) e 24 px de folga.
  React.useEffect(() => {
    if (!mostrarBarra || !destino) return;
    const area = areaDeRolagem(raiz.current, destino);
    if (!area || area.dataset.reservaDaBarra) return;
    const antes = area.style.paddingBottom;
    const base = parseFloat(getComputedStyle(area).paddingBottom) || 0;
    area.dataset.reservaDaBarra = "sim";
    area.style.paddingBottom = `calc(${base}px + 5.5rem + env(safe-area-inset-bottom, 0px))`;
    return () => { area.style.paddingBottom = antes; delete area.dataset.reservaDaBarra; };
  }, [mostrarBarra, destino]);

  // Linha de cima do computador: a trilha fica a pelo menos 60 px dos botões e as ações nunca descem. A medida vem de
  // uma cópia invisível (a trilha com 3, 2 e 1 nível e as ações com "Mais ações" inteiro e só com os três pontinhos):
  // o primeiro arranjo que cabe na largura do cabeçalho vale; se nenhum couber, o desenho compacto.
  const medida = React.useRef<HTMLDivElement>(null);
  const medirLinha = temEstruturadas && modo !== "compacto";
  useLayoutSeguro(() => {
    const r = raiz.current;
    const m = medida.current;
    if (!medirLinha || !r || !m) { setEstagio(0); return; }
    const medir = () => {
      const cs = getComputedStyle(r);
      const largura = r.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      const w = (nome: string) => m.querySelector<HTMLElement>(`[data-medida="${nome}"]`)?.getBoundingClientRect().width ?? 0;
      const [t3, t2, t1, cheias, icone] = [w("trilha-3"), w("trilha-2"), w("trilha-1"), w("acoes-cheias"), w("acoes-icone")];
      const cabe = (trilhaW: number, acoesW: number) => trilhaW + DISTANCIA_DA_TRILHA + acoesW <= largura + 0.5;
      const novo: Estagio = cabe(t3, cheias) ? 0 : cabe(t3, icone) ? 1 : cabe(t2, icone) ? 2 : cabe(t1, icone) ? 3 : 4;
      setEstagio((antes) => (antes === novo ? antes : novo));
    };
    medir();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => medir());
    ro.observe(r);
    // A cópia tem 0 × 0 (para não criar rolagem); quem muda de tamanho (fonte carregada, rótulo novo) são as peças.
    m.querySelectorAll<HTMLElement>("[data-medida]").forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [medirLinha, titulo, trilha, itensDoMenu.length, acaoPrincipal?.rotulo, secundariaVisivel?.rotulo, tx.maisAcoes]);

  /** Botão de uma ação: no cabeçalho, o tamanho padrão; na barra flutuante, 48 px (classe). */
  const botao = (a: AcaoDaPagina, variante: "default" | "secondary", flutuante = false) => {
    const tamanho = flutuante ? "lg" : "default";
    const classe = flutuante ? cn("pointer-events-auto h-12 min-w-0 shadow-[var(--shadow-lg)]", variante === "secondary" && "bg-card backdrop-blur-md dark:bg-card") : undefined;
    const marca = flutuante ? { "data-pilula": "" } : {};
    if (a.href && !a.desabilitada) {
      const L = componenteDeLink ?? "a";
      return <Button asChild variant={variante} size={tamanho} className={classe} {...marca}><L href={a.href} onClick={a.onClick}>{a.icone}{a.rotulo}</L></Button>;
    }
    return <Button type="button" variant={variante} size={tamanho} onClick={a.onClick} disabled={a.desabilitada} className={classe} {...marca}>{a.icone}{a.rotulo}</Button>;
  };

  const so = (desenho: "computador" | "compacto") => (desenho === "computador" ? SO_COMPUTADOR[modoEfetivo] : SO_COMPACTO[modoEfetivo]);
  // A trilha aparece sempre, e o último nível é a página atual com o mesmo nome do título (sem o destaque).
  // Sem a prop, só a página atual.
  const nomeDaPagina = titulo.replace(/\*\*/g, "");
  const itensDaTrilha: ItemDaTrilha[] = trilha?.length
    ? [...trilha.slice(0, -1), { ...trilha[trilha.length - 1]!, rotulo: nomeDaPagina }]
    : [{ rotulo: nomeDaPagina }];
  // "Mais ações": o BotaoMaisAcoes do DS (ui/mais-acoes.tsx), com a janela no estilo da busca.
  const propsDoMais = {
    acoes: itensDoMenu,
    rotulo: tx.maisAcoes,
    descricao: `${tx.acoesDaPagina}: ${nomeDaPagina}`,
    componenteDeLink,
    textos: { dica: tx.dicaDaJanela, cancelar: tx.cancelar },
  };

  /* Linha de cima do computador: trilha à esquerda, ações à direita. */
  const botoesDaLinha = (soIcone: boolean) => (
    <>
      {secundariaVisivel && botao(secundariaVisivel, "secondary")}
      {itensDoMenu.length > 0 && <BotaoMaisAcoes {...propsDoMais} forma={soIcone ? "icone" : "botao"} />}
      {acaoPrincipal && botao(acaoPrincipal, "default")}
    </>
  );
  // Com a barra no pé da tela, as ações nunca descem (a linha não quebra). No modo "computador" (demonstrações), sem
  // espaço nem para 1 nível, a trilha encolhe no lugar. Sem a barra (forma antiga), as ações descem como último recurso.
  const linhaQuebra = !naBarra;
  const acoesComputador = temAcoes && (
    // Celular (abaixo de 640 px), quando as ações ficam aqui: uma por linha, na largura toda.
    <div data-slot="acoes-da-pagina" className={cn("ml-auto flex max-w-full items-center justify-end gap-2 max-sm:grid max-sm:w-full max-sm:grid-cols-1 max-sm:[&>*]:w-full", linhaQuebra ? "flex-wrap" : "shrink-0 flex-nowrap", naBarra && so("computador"))}>
      {temEstruturadas ? botoesDaLinha(maisSoIcone) : acoes}
    </div>
  );
  // A cópia invisível que mede os arranjos (sem foco e fora da leitura de tela: visibility hidden).
  const copiaDaMedida = medirLinha && (
    <div ref={medida} aria-hidden data-slot="cabecalho-da-pagina-medida" className="pointer-events-none invisible absolute top-0 left-0 h-0 w-0 overflow-hidden">
      {[3, 2, 1].map((n) => (
        <div key={n} data-medida={`trilha-${n}`} className="w-max">
          <Trilha modo="trilha" maximo={n} itens={itensDaTrilha} textos={{ niveisAnteriores: tx.niveisAnteriores }} />
        </div>
      ))}
      <div data-medida="acoes-cheias" className="flex w-max items-center gap-2">{botoesDaLinha(false)}</div>
      <div data-medida="acoes-icone" className="flex w-max items-center gap-2">{botoesDaLinha(true)}</div>
    </div>
  );
  const linhaComputador = (
    // No celular e no tablet, esta linha só aparece quando as ações ficam nela (forma antiga ou barraNoCelular={false}).
    <div data-slot="cabecalho-da-pagina-topo" data-mais-so-icone={(maisSoIcone && itensDoMenu.length > 0) || undefined} data-niveis={niveis} className={cn("mb-6 flex min-h-10 items-center gap-x-15 gap-y-3", linhaQuebra ? "flex-wrap" : "flex-nowrap", !(temAcoes && !naBarra) && so("computador"))}>
      <Trilha modo="trilha" maximo={niveis} itens={itensDaTrilha} componenteDeLink={componenteDeLink} rotulo={tx.trilha} textos={{ niveisAnteriores: tx.niveisAnteriores }} className={cn("min-w-0", so("computador"), estagio === 4 && !compacto && "[&_[data-slot=breadcrumb-list]]:flex-nowrap [&_[data-slot=breadcrumb-page]]:block [&_[data-slot=breadcrumb-page]]:truncate")} />
      {acoesComputador}
    </div>
  );

  return (
    <header
      ref={raiz}
      data-slot="cabecalho-da-pagina"
      data-modo={modo}
      data-compacto={compacto || undefined}
      className={cn("relative min-w-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-[var(--duration-slow)]", className)}
    >
      {/* Celular e tablet: voltar para a página de cima + nome da página atual (sem página de cima, só o nome). */}
      <Trilha modo="voltar" itens={itensDaTrilha} componenteDeLink={componenteDeLink} rotulo={tx.trilha} textos={{ voltarPara: tx.voltarPara, niveisAnteriores: tx.niveisAnteriores }} className={cn("mb-6", so("compacto"))} />

      {/* Computador: trilha e ações na mesma linha. Sem barra flutuante, as ações ficam aqui também no compacto. */}
      {linhaComputador}
      {copiaDaMedida}

      {pre && <p data-slot="pre-titulo" className="mb-2 text-body font-semibold text-primary-text sm:text-body-lg">{pre}</p>}
      <Heading level={nivel} size="page" id={idDoTitulo} tabIndex={idDoTitulo ? -1 : undefined} className="leading-[1.1] outline-none">
        {titulo}
      </Heading>
      {descricao && <p data-slot="descricao-da-pagina" className="mt-3 max-w-[65ch] text-body leading-relaxed text-muted-foreground [text-wrap:pretty]">{descricao}</p>}

      {abas && <div data-slot="abas-da-pagina-lugar" className="mt-6">{abas}</div>}

      {/* Barra flutuante do celular e do tablet. */}
      {mostrarBarra && destino && createPortal(
        <div
          role="group"
          aria-label={tx.acoesDaPagina}
          data-slot="barra-de-acoes-da-pagina"
          className={cn(
            "pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-end gap-3 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]",
            "pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))]",
            // Celular (abaixo de 768 px): a barra ocupa a largura toda; o botão redondo fica à esquerda e a pílula cresce
            // até a borda direita. Uma faixa do fundo da página sobe por trás dos botões, para eles lerem bem sobre o conteúdo.
            "max-md:justify-start max-md:bg-gradient-to-t max-md:from-background max-md:via-background/85 max-md:to-transparent max-md:[&>[data-pilula]]:flex-1",
            "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-[var(--duration-slow)]",
          )}
        >
          {itensDaBarra.length > 0 && <BotaoMaisAcoes {...propsDoMais} acoes={itensDaBarra} forma="redondo" className="pointer-events-auto" />}
          {/* Sem principal, a secundária é a pílula da barra (de contorno). */}
          {secundariaVisivel && !acaoPrincipal && botao(secundariaVisivel, "secondary", true)}
          {acaoPrincipal && botao(acaoPrincipal, "default", true)}
        </div>,
        destino,
      )}

    </header>
  );
}

/* ── Abas da página (sublinhadas) ────────────────────────────── */
type AbaDaPagina = {
  valor: string;
  rotulo: string;
  /** Com href, as abas viram links de navegação (uma página por aba), com aria-current na atual. */
  href?: string;
  /** Quantidade opcional ao lado do rótulo. */
  quantidade?: number;
};

type AbasDaPaginaProps = {
  abas: AbaDaPagina[];
  /** Valor da aba ativa. */
  valor: string;
  onChange?: (valor: string) => void;
  /** Nome do grupo de abas para leitores de tela. Padrão: "Seções da página". */
  rotulo?: string;
  /** Liga cada aba ao painel: id `${idBase}-aba-${valor}`; o painel usa id `${idBase}-painel` e role="tabpanel". */
  idBase?: string;
  componenteDeLink?: React.ElementType;
  className?: string;
};

/**
 * AbasDaPagina: as abas sublinhadas do cabeçalho da página, com o mesmo desenho da TabsList estilo="sublinhado"
 * (as classes abasSublinhadas de tabs.tsx). Aba ativa com o texto e o indicador na cor da marca (o indicador desliza
 * até a aba escolhida); as outras em cinza, ficando escuras no hover; linha divisória sutil na largura toda. Nunca quebram de linha: quando não cabem, rolam para o lado (o canto esmaecido mostra que há mais) e a aba
 * ativa fica sempre à vista. Sem href: role="tablist", setas, Home e End trocam de aba. Com href: links numa <nav>.
 * 44 px de toque; com "menos movimento", o indicador muda sem deslizar.
 */
function AbasDaPagina({ abas, valor, onChange, rotulo = "Seções da página", idBase, componenteDeLink, className }: AbasDaPaginaProps) {
  const trilho = React.useRef<HTMLDivElement>(null);
  const refs = React.useRef<(HTMLElement | null)[]>([]);
  const [indicador, setIndicador] = React.useState<{ x: number; w: number } | null>(null);
  const [pronto, setPronto] = React.useState(false);
  const [bordas, setBordas] = React.useState({ esq: false, dir: false });
  const reduzido = useMovimentoReduzido();
  const comoLinks = abas.some((a) => a.href);
  const ativa = Math.max(0, abas.findIndex((a) => a.valor === valor));

  const medir = React.useCallback(() => {
    const el = refs.current[ativa];
    const t = trilho.current;
    if (el) setIndicador({ x: el.offsetLeft, w: el.offsetWidth });
    if (t) setBordas({ esq: t.scrollLeft > 1, dir: t.scrollLeft + t.clientWidth < t.scrollWidth - 1 });
  }, [ativa]);

  useLayoutSeguro(() => { medir(); }, [medir, abas]);
  // O indicador só desliza depois da primeira medida (na entrada, aparece já no lugar).
  React.useEffect(() => { const id = requestAnimationFrame(() => setPronto(true)); return () => cancelAnimationFrame(id); }, []);
  React.useEffect(() => {
    const t = trilho.current;
    if (!t || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => medir());
    ro.observe(t);
    if (t.firstElementChild) ro.observe(t.firstElementChild);
    return () => ro.disconnect();
  }, [medir]);
  // A aba ativa fica sempre à vista (com uma folga de 32 px para o canto esmaecido).
  React.useEffect(() => {
    const el = refs.current[ativa];
    const t = trilho.current;
    if (!el || !t || t.scrollWidth <= t.clientWidth) return;
    const folga = 32;
    const esq = el.offsetLeft - folga;
    const dir = el.offsetLeft + el.offsetWidth + folga;
    const behavior: ScrollBehavior = reduzido || !pronto ? "auto" : "smooth";
    if (esq < t.scrollLeft) t.scrollTo({ left: Math.max(0, esq), behavior });
    else if (dir > t.scrollLeft + t.clientWidth) t.scrollTo({ left: dir - t.clientWidth, behavior });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ativa]);

  const mover = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const n = e.key === "Home" ? 0 : e.key === "End" ? abas.length - 1 : (i + dir + abas.length) % abas.length;
    refs.current[n]?.focus();
    onChange?.(abas[n]!.valor);
  };

  const mascara = bordas.esq || bordas.dir
    ? `linear-gradient(to right, ${bordas.esq ? "transparent 0, #000 2rem" : "#000 0"}, ${bordas.dir ? "#000 calc(100% - 2rem), transparent 100%" : "#000 100%"})`
    : undefined;

  // O mesmo desenho das abas sublinhadas da TabsList (tabs.tsx): uma só aba sublinhada no DS.
  const classeDaAba = (ativo: boolean) => cn(abasSublinhadas.aba, ativo ? abasSublinhadas.ativa : abasSublinhadas.inativa);
  // O rótulo reserva a largura do negrito, para a aba não mudar de tamanho quando fica ativa.
  const conteudo = (a: AbaDaPagina, ativo: boolean) => (
    <>
      <span className="grid">
        <span className={cn("col-start-1 row-start-1", ativo && "font-semibold")}>{a.rotulo}</span>
        <span aria-hidden className="invisible col-start-1 row-start-1 h-0 font-semibold">{a.rotulo}</span>
      </span>
      {a.quantidade !== undefined && (
        <span className={cn("rounded-full px-2 text-label font-semibold tabular-nums", ativo ? "bg-primary-suave text-primary-text" : "bg-muted text-muted-foreground")}>
          {a.quantidade.toLocaleString("pt-BR")}
        </span>
      )}
    </>
  );

  const itens = abas.map((a, i) => {
    const ativo = i === ativa;
    const ref = (el: HTMLElement | null) => { refs.current[i] = el; };
    if (comoLinks) {
      const L = componenteDeLink ?? "a";
      return (
        <li key={a.valor} className="flex">
          <L ref={ref} href={a.href} aria-current={ativo ? "page" : undefined} onClick={() => onChange?.(a.valor)} className={classeDaAba(ativo)}>
            {conteudo(a, ativo)}
          </L>
        </li>
      );
    }
    return (
      <button
        key={a.valor}
        ref={ref}
        type="button"
        role="tab"
        id={idBase ? `${idBase}-aba-${a.valor}` : undefined}
        aria-controls={idBase ? `${idBase}-painel` : undefined}
        aria-selected={ativo}
        tabIndex={ativo ? 0 : -1}
        onClick={() => onChange?.(a.valor)}
        onKeyDown={(e) => mover(e, i)}
        className={classeDaAba(ativo)}
      >
        {conteudo(a, ativo)}
      </button>
    );
  });

  const lista = comoLinks
    ? <ul className="flex">{itens}</ul>
    : <div role="tablist" aria-label={rotulo} aria-orientation="horizontal" className="flex">{itens}</div>;

  const corpo = (
    <div data-slot="abas-da-pagina" className={cn("relative min-w-0", className)}>
      {/* Linha divisória sutil, na largura toda. */}
      <span aria-hidden className={abasSublinhadas.divisoria} />
      <div
        ref={trilho}
        onScroll={medir}
        className="relative overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={mascara ? { maskImage: mascara, WebkitMaskImage: mascara } : undefined}
      >
        <div className="relative w-max min-w-full">
          {lista}
          {indicador && (
            <span
              aria-hidden
              data-slot="abas-da-pagina-indicador"
              className={cn(abasSublinhadas.indicador, pronto && abasSublinhadas.deslize)}
              style={{ width: indicador.w, transform: `translateX(${indicador.x}px)` }}
            />
          )}
        </div>
      </div>
    </div>
  );

  return comoLinks ? <nav aria-label={rotulo}>{corpo}</nav> : corpo;
}

export { CabecalhoDaPagina, AbasDaPagina };
export type { CabecalhoDaPaginaProps, AbasDaPaginaProps, AbaDaPagina, AcaoDaPagina, AcaoDoMenuDaPagina, ItemDaTrilha, TextosDoCabecalho };
