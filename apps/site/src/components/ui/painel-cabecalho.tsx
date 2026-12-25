"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn, semViuvasNos } from "./utils";
import { Heading } from "./heading";
import { abasSublinhadas } from "./tabs";
import { Button } from "./button";
import { Trilha, type ItemDaTrilha } from "./breadcrumb";
import { BotaoMaisAcoes, type AcaoDaLista } from "./mais-acoes";

/**
 * Cabeçalho da página (CabecalhoDaPagina): o cabeçalho único das telas administrativas, o mesmo componente e a mesma
 * API nos dois design systems; só os tokens mudam. Todo cabeçalho tem pré-título, título e descrição; a trilha, as
 * ações e as abas, quando não existem, saem sem deixar espaço vazio. Fica fora de qualquer card, direto no fundo da página; o conteúdo vem embaixo.
 *
 * Partes, nesta ordem, no computador (a partir de 1280 px de tela):
 *  1. trilha (Trilha do DS), sozinha na linha de cima. A trilha só aparece quando a página fica dentro de outra e a
 *     pessoa chega a ela a partir dessa outra; página aberta direto pelo menu não tem trilha, e a linha não aparece.
 *     Ela mostra só as páginas acima da atual (o título já diz qual é a página), no máximo 3 níveis (os anteriores
 *     ficam no "…", um menu); quando falta espaço, encolhe de 3 para 2 e para 1 nível. No temático, a trilha e as
 *     ações dividem esta linha (as ações nunca descem: quando falta espaço, primeiro "Mais ações" vira só os três
 *     pontinhos; depois a trilha encolhe; se nem 1 nível couber com as ações, o cabeçalho passa ao desenho compacto do
 *     celular e do tablet, pela largura que sobra, e não só pela largura da tela);
 *  2. pré-título (preTitulo): saudação, nome do módulo ou categoria, menor que o título, na cor da marca. Todo
 *     cabeçalho tem pré-título, título e descrição. No padrão, as ações ficam à direita, alinhadas ao pré-título, com
 *     ou sem trilha (com o cabeçalho abaixo de 768 px de largura, logo abaixo do texto); no temático sem trilha, logo
 *     abaixo do texto, porque a direita é da ilustração;
 *  3. título (Heading tamanho "page", h1): o nome da página, curto (até cerca de 40 caracteres, de 1 a 4 palavras, o
 *     mesmo nome do menu); frases maiores vão para a descrição. Quebra de linha natural, nunca reticências; o trecho
 *     entre ** ** fica na cor da marca;
 *  4. descrição: texto secundário, várias linhas, no máximo cerca de 65 caracteres por linha;
 *  5. abas da página (AbasDaPagina): só as sublinhadas, alinhadas à esquerda, na largura toda, com a linha divisória.
 *
 * Duas variações, no mesmo componente e com a mesma hierarquia de texto:
 *  - padrão: as partes acima, uma embaixo da outra;
 *  - temática (com ilustracao): para páginas que precisam acolher e explicar antes dos números (reconhecimento,
 *    programa, conquista). Pré-título, título, frase de apoio (subtitulo) e descrição à esquerda e a ilustração à
 *    direita, sobre um degradê da marca (fundo "suave", "pagina" ou "nenhum"). A trilha, as ações e as abas não mudam.
 *    Pela largura do cabeçalho: abaixo de 576 px, a ilustração fica centralizada acima do texto, 20% menor; de 576 a
 *    767 px, à direita, até 40% da largura; a partir de 768 px, no tamanho dela.
 *    O título fica na mesma distância da trilha que no padrão, e o texto e a ilustração começam na mesma altura.
 *
 * Ações (no máximo dois botões): acaoPrincipal (botão cheio, na ponta direita), acaoSecundaria (botão secundário, à
 * esquerda da principal) e maisAcoes (o BotaoMaisAcoes do DS, ui/mais-acoes.tsx, que abre a janela de ações no
 * estilo da busca). Com principal, secundária e mais ações, a secundária entra no topo da lista, para nunca passar de
 * dois botões. Ações destrutivas ficam por último e pedem confirmação (confirmacao). Sem ações complementares, o botão
 * não aparece. A trilha é a Trilha do DS (ui/breadcrumb.tsx).
 *
 * Celular e tablet (abaixo de 1280 px de tela, ou, no temático, quando nem 1 nível da trilha cabe com as ações):
 * a trilha vira "voltar" (seta e nome da página de cima; sem página de cima, nada); as abas rolam para o lado quando não cabem, com a aba ativa sempre à vista; as ações vão para
 * uma barra flutuante no pé da tela: o botão redondo de mais ações e a ação principal em pílula. No celular (tela
 * abaixo de 768 px) e numa tela de computador (a partir de 1280 px, quando o cabeçalho fica estreito demais), a barra
 * ocupa a largura toda: o botão redondo à esquerda e a pílula crescendo até a borda direita; no tablet (768 a 1279 px
 * de tela), os dois à direita.
 * A barra respeita a área segura do aparelho e reserva espaço no fim da rolagem, para não cobrir o conteúdo.
 *
 * A barra é desenhada no fim do <body> (portal); dentro de um elemento marcado com data-destino-da-barra (moldura de
 * demonstração), vai para ele, e essa moldura precisa criar o próprio contexto de posição (contain: layout ou
 * transform), para a barra ficar no pé dela; sem rolagem própria, a moldura ganha o espaço da barra embaixo.
 * data-destino-da-barra="celular" ou "tablet" fixa o desenho da barra numa moldura que imita um aparelho; sem valor, o
 * desenho segue a largura da tela, como na página de verdade.
 * modo "compacto" fixa o desenho do celular e do tablet; modo "computador" mostra o desenho do computador em qualquer
 * tela, mas, como no modo "auto", passa ao desenho compacto (no temático) quando nem 1 nível da trilha cabe com as ações: nenhum
 * modo deixa as ações descerem ou saírem da área do cabeçalho.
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
  /**
   * Título; o trecho entre ** ** fica em destaque, na cor da marca. O único item obrigatório. Pode ser um elemento (uma
   * marca, por exemplo): aí passe nomeDaPagina, ou o último item da trilha com o nome da página.
   */
  titulo: React.ReactNode;
  /** Nome da página em texto, para a trilha e os leitores de tela, quando o título é um elemento. */
  nomeDaPagina?: string;
  /** Frase de apoio logo abaixo do título (variação temática); use <strong> para destacar um trecho. */
  subtitulo?: React.ReactNode;
  /**
   * Ilustração à direita do texto: liga a variação temática, para páginas que precisam acolher e explicar antes dos
   * números (reconhecimento, programa, conquista). No celular, fica centralizada acima do texto, 20% menor.
   */
  ilustracao?: React.ReactNode;
  /**
   * Fundo da variação temática. "suave" (padrão com ilustração): degradê da marca atrás da ilustração. "pagina": o
   * degradê se espalha pela largura toda e desce por trás dos primeiros cards (a área de rolagem precisa de `isolate` e
   * `overflow-x: hidden`). "nenhum" (padrão sem ilustração): o fundo da página.
   */
  fundo?: "suave" | "pagina" | "nenhum";
  /** Linha curta acima do título, na cor da marca (saudação, módulo, categoria). */
  preTitulo?: React.ReactNode;
  /** Nome antigo de preTitulo (continua funcionando). */
  saudacao?: React.ReactNode;
  descricao?: React.ReactNode;
  /**
   * Trilha: da página mais alta até a atual (a última é a página atual, que não aparece: o título já está logo abaixo).
   * Passe só quando a página fica dentro de outra e a pessoa chega a ela a partir dessa outra; página aberta direto pelo
   * menu não leva trilha. A trilha mostra as páginas acima da atual; no celular e no tablet, vira "voltar" (seta e nome
   * da página de cima). Sem trilha, a linha de cima não aparece.
   */
  trilha?: ItemDaTrilha[];
  acaoPrincipal?: AcaoDaPagina;
  acaoSecundaria?: AcaoDaPagina;
  /** Ações complementares, no menu "Mais ações". */
  maisAcoes?: AcaoDoMenuDaPagina[];
  /**
   * Forma antiga: ações livres (só botões do DS). Prefira acaoPrincipal, acaoSecundaria e maisAcoes, que vão para a barra do
   * pé da tela no celular e no tablet. Um controle que muda o conteúdo (controle segmentado, filtro, período) não é ação:
   * fica fora do cabeçalho, logo abaixo dele e acima do conteúdo que muda.
   */
  acoes?: React.ReactNode;
  /** Abas da página: use AbasDaPagina (sempre aqui, nunca soltas depois do cabeçalho). */
  abas?: React.ReactNode;
  /** Componente de link do roteador do produto (ex.: Link do Next.js), para a trilha e as ações com href. */
  componenteDeLink?: React.ElementType;
  /** Ações na barra flutuante no celular e no tablet. Padrão: true. Com false, ficam na linha de cima em toda largura. */
  barraNoCelular?: boolean;
  /**
   * "auto" (padrão): o desenho do computador a partir de 1280 px de tela, enquanto a linha de cima couber na largura do
   * cabeçalho. "computador": o mesmo, em qualquer tela (demonstrações). "compacto": sempre o desenho do celular e do
   * tablet. Em "auto" e "computador", sem espaço nem para 1 nível da trilha com as ações, vale o desenho compacto.
   */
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
  // Na página de verdade, quem rola é a própria página; numa moldura de demonstração sem rolagem própria, a própria
  // moldura ganha o espaço embaixo, para a barra nunca cobrir o fim do conteúdo.
  return limite;
}

/** Distância mínima entre a trilha e os botões, na linha de cima do computador (60 px). */
const DISTANCIA_DA_TRILHA = 60;

/**
 * Como a linha de cima do computador se ajusta à largura, nesta ordem (as ações nunca descem):
 * 0: tudo inteiro; 1: "Mais ações" só com os três pontinhos; 2: trilha com 2 níveis; 3: trilha com 1 nível;
 * 4: nem assim cabe: desenho compacto ("voltar" e a barra no pé da tela). No padrão, a linha é só da trilha (as ações
 * ficam na linha do pré-título): ela encolhe de 3 para 2 e 1 nível e, no 4, o nome corta com reticências.
 */
type Estagio = 0 | 1 | 2 | 3 | 4;

/**
 * CabecalhoDaPagina: a abertura das telas do painel. Trilha na primeira linha, pré-título com as ações à direita,
 * título, descrição e abas sublinhadas; no celular e no tablet, "voltar" e a barra de ações no pé da tela.
 */
function CabecalhoDaPagina({
  titulo, nomeDaPagina: nomeInformado, subtitulo, ilustracao, fundo, preTitulo, saudacao, descricao, trilha, acaoPrincipal, acaoSecundaria, maisAcoes, acoes, abas, componenteDeLink,
  barraNoCelular = true, modo = "auto", nivel = 1, idDoTitulo, textos, className,
}: CabecalhoDaPaginaProps) {
  const tx = { maisAcoes: "Mais ações", voltarPara: "Voltar para", acoesDaPagina: "Ações da página", cancelar: "Cancelar", dicaDaJanela: "↑ ↓ para andar · Enter para escolher · Esc para fechar", ...textos };
  const raiz = React.useRef<HTMLElement>(null);
  const compactoPelaTela = useCompacto(modo);
  const [destino, setDestino] = React.useState<HTMLElement | null>(null);
  const [estagio, setEstagio] = React.useState<Estagio>(0);
  const pre = preTitulo ?? saudacao;
  const tematico = !!ilustracao;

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
  // Padrão: as ações ficam sempre à direita, na linha do pré-título (com ou sem trilha); a trilha tem a linha de cima só
  // para ela.
  const acoesNoPre = !tematico && temAcoes;
  // Sem espaço nem para 1 nível da trilha com as ações: o desenho compacto, pela largura que sobra no cabeçalho (nos
  // modos "auto" e "computador"), para as ações nunca descerem nem passarem da borda.
  // No padrão, a trilha não divide a linha com as ações: ela só encolhe, sem passar ao desenho compacto.
  const compactoPelaLargura = modo !== "compacto" && naBarra && estagio === 4 && !acoesNoPre;
  const compacto = compactoPelaTela || compactoPelaLargura;
  const modoEfetivo = compactoPelaLargura ? "compacto" : modo;
  const maisSoIcone = !acoesNoPre && estagio >= 1;
  const niveis = estagio >= 3 ? 1 : estagio === 2 ? 2 : 3;

  // A barra vai para o fim do <body>, ou para a moldura de demonstração marcada com data-destino-da-barra.
  React.useEffect(() => {
    setDestino((raiz.current?.closest("[data-destino-da-barra]") as HTMLElement | null) ?? document.body);
  }, []);
  const mostrarBarra = naBarra && compacto && !!destino;

  // Desenho da barra pela largura da tela: no tablet (768 a 1279 px), os botões à direita; no celular (abaixo de 768 px)
  // e no computador (a partir de 1280 px, onde a barra só aparece quando o cabeçalho fica estreito demais), a barra do
  // celular, na largura toda. Numa moldura que imita um aparelho, data-destino-da-barra="celular" ou "tablet" fixa.
  const [larguraDaBarra, setLarguraDaBarra] = React.useState<number | null>(null);
  useLayoutSeguro(() => {
    if (!mostrarBarra) return;
    const medir = () => setLarguraDaBarra(window.innerWidth);
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [mostrarBarra]);
  const aparelho = destino?.dataset.destinoDaBarra;
  const barraDeCelular = aparelho === "celular" || (aparelho !== "tablet" && ((larguraDaBarra ?? 0) < 768 || (larguraDaBarra ?? 0) >= 1280));
  const barraEstreita = aparelho === "celular" || (aparelho !== "tablet" && (larguraDaBarra ?? 0) < 640);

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
      // Largura de layout (offsetWidth), que não muda quando um ancestral está reduzido ou ampliado (transform).
      const w = (nome: string) => m.querySelector<HTMLElement>(`[data-medida="${nome}"]`)?.offsetWidth ?? 0;
      const [t3, t2, t1, cheias, icone] = [w("trilha-3"), w("trilha-2"), w("trilha-1"), w("acoes-cheias"), w("acoes-icone")];
      // offsetWidth arredonda: 1 px de folga garante os 60 px mesmo com larguras fracionadas.
      // No padrão, as ações ficam na linha do pré-título: a linha de cima é só da trilha.
      const cabe = (trilhaW: number, acoesW: number) => trilhaW + DISTANCIA_DA_TRILHA + (acoesNoPre ? 0 : acoesW) + 1 <= largura;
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
  }, [medirLinha, acoesNoPre, titulo, trilha, itensDoMenu.length, acaoPrincipal?.rotulo, secundariaVisivel?.rotulo, tx.maisAcoes]);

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
  // O último item da trilha é a página atual (com o nome do título, sem o destaque): ele não aparece, mas dá o nome à tela.
  // Com o título em elemento, o nome vem de nomeDaPagina ou do último item da trilha.
  const nomeDaPagina = nomeInformado ?? (typeof titulo === "string" ? titulo.replace(/\*\*/g, "") : trilha?.[trilha.length - 1]?.rotulo ?? "");
  const itensDaTrilha: ItemDaTrilha[] = trilha?.length
    ? [...trilha.slice(0, -1), { ...trilha[trilha.length - 1]!, rotulo: nomeDaPagina }]
    : nomeDaPagina ? [{ rotulo: nomeDaPagina }] : [];
  // A trilha mostra só as páginas acima da atual: sem nenhuma, não há trilha.
  const temTrilha = itensDaTrilha.length > 1;
  const fundoEfetivo = fundo ?? (tematico ? "suave" : "nenhum");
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
  // Com a barra no pé da tela, as ações nunca descem (a linha não quebra): sem espaço nem para 1 nível, o desenho
  // compacto. Sem a barra (forma antiga ou barraNoCelular={false}), as ações descem como último recurso.
  const linhaQuebra = !naBarra;
  // Padrão: as ações ficam sempre na linha do pré-título, à direita (com trilha, a linha de cima é só dela). Temático
  // sem trilha: as ações ficam logo abaixo do texto, porque a direita é da ilustração; com trilha, na linha da trilha.
  // No desenho compacto, nada muda.
  const acoesAoLado = tematico && !temTrilha && temAcoes;
  const acoesForaDaLinha = acoesNoPre || acoesAoLado;
  const linhaNoComputador = temTrilha || (temAcoes && !acoesForaDaLinha);
  const linhaNoCompacto = temAcoes && !naBarra;
  const acoesJuntoDoTexto = (lugar: "titulo" | "texto") => (
    <div
      data-slot="acoes-da-pagina"
      data-lugar={lugar}
      className={cn(
        "flex items-center gap-2",
        // Ao lado do texto só quando o cabeçalho tem pelo menos 768 px; mais estreito, o título ficaria espremido, e as
        // ações vão para logo abaixo do texto.
        lugar === "titulo"
          ? "mt-6 flex-wrap justify-start @3xl:mt-0 @3xl:ml-8 @3xl:shrink-0 @3xl:flex-nowrap @3xl:justify-end"
          : "mt-6 flex-wrap justify-start",
        so("computador"),
      )}
    >
      {temEstruturadas ? botoesDaLinha(maisSoIcone) : acoes}
    </div>
  );
  const acoesComputador = temAcoes && (
    <div
      data-slot="acoes-da-pagina"
      className={cn(
        "ml-auto flex max-w-full items-center justify-end gap-2",
        acoesForaDaLinha && so("compacto"),
        linhaQuebra
          // Sem a barra, no celular (abaixo de 640 px): uma ação por linha, na largura toda; o botão só com os três
          // pontinhos fica no tamanho dele, à direita (nunca uma pílula larga e vazia).
          ? "flex-wrap max-sm:grid max-sm:w-full max-sm:grid-cols-1 max-sm:[&>*:not([aria-label])]:w-full max-sm:[&>[aria-label]]:justify-self-end"
          : "shrink-0 flex-nowrap",
        naBarra && so("computador"),
      )}
    >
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
    <div data-slot="cabecalho-da-pagina-topo" data-mais-so-icone={(maisSoIcone && itensDoMenu.length > 0) || undefined} data-niveis={niveis} className={cn("mb-6 flex min-h-10 items-center gap-x-15 gap-y-3", linhaQuebra ? "flex-wrap" : "flex-nowrap", linhaNoComputador ? !linhaNoCompacto && so("computador") : linhaNoCompacto ? so("compacto") : "hidden")}>
      {temTrilha && <Trilha modo="trilha" maximo={niveis} itens={itensDaTrilha} componenteDeLink={componenteDeLink} rotulo={tx.trilha} textos={{ niveisAnteriores: tx.niveisAnteriores }} className={cn("min-w-0", so("computador"), estagio === 4 && !compacto && "[&_[data-slot=breadcrumb-list]]:flex-nowrap [&_[data-slot=breadcrumb-item]:last-child]:min-w-0 [&_[data-slot=trilha-nome]]:block [&_[data-slot=trilha-nome]]:truncate")} />}
      {acoesComputador}
    </div>
  );

  // Segundo nível: pré-título, título, frase de apoio e descrição.
  const preDoCabecalho = pre && <p data-slot="pre-titulo" className="mb-2 text-body font-semibold text-primary-text sm:text-body-lg">{pre}</p>;
  const corpoDoCabecalho = (
    <>
      <Heading level={nivel} size="page" id={idDoTitulo} tabIndex={idDoTitulo ? -1 : undefined} className="leading-[1.1] outline-none">
        {semViuvasNos(titulo)}
      </Heading>
      {subtitulo && <p data-slot="subtitulo-da-pagina" className="mt-3 text-subtitle leading-snug text-foreground [&_strong]:font-bold">{subtitulo}</p>}
      {descricao && <p data-slot="descricao-da-pagina" className={cn("max-w-[65ch] text-body leading-relaxed text-muted-foreground", subtitulo ? "mt-2" : "mt-3")}>{semViuvasNos(descricao)}</p>}
    </>
  );
  const textoDoCabecalho = (
    <>
      {preDoCabecalho}
      {corpoDoCabecalho}
    </>
  );
  // Padrão: as ações à direita, centralizadas na linha do pré-título (os 6 px acima compensam o botão, mais
  // alto que a linha; sem pré-título, alinhadas ao título). Com o
  // cabeçalho abaixo de 768 px de largura, logo abaixo do texto.
  const textoComAcoes = (
    <div data-slot="texto-com-acoes" className="@container">
      <div className="grid grid-cols-1 items-start @3xl:grid-cols-[minmax(0,1fr)_auto]">
        {preDoCabecalho && <div className="min-w-0 @3xl:col-start-1 @3xl:row-start-1">{preDoCabecalho}</div>}
        <div className={cn("min-w-0 @3xl:col-start-1", preDoCabecalho ? "@3xl:row-start-2" : "@3xl:row-start-1")}>{corpoDoCabecalho}</div>
        <div data-slot="lugar-das-acoes" className={cn("@3xl:col-start-2 @3xl:row-start-1", preDoCabecalho && "@3xl:row-span-2 @3xl:-mt-1.5")}>{acoesJuntoDoTexto("titulo")}</div>
      </div>
    </div>
  );

  const comDegrade = tematico && fundoEfetivo === "suave";
  const topoDoCabecalho = (
    <>
      {/* Celular e tablet: seta e nome da página de cima (sem página de cima, nada). */}
      {temTrilha && <Trilha modo="voltar" itens={itensDaTrilha} componenteDeLink={componenteDeLink} rotulo={tx.trilha} textos={{ voltarPara: tx.voltarPara, niveisAnteriores: tx.niveisAnteriores }} className={cn("mb-6", so("compacto"))} />}

      {/* Computador: a trilha (no temático, com as ações). Sem barra flutuante, as ações ficam aqui no compacto. */}
      {linhaComputador}
      {copiaDaMedida}

      {tematico ? (
        // Variação temática: o texto à esquerda e a ilustração à direita, sobre o degradê da marca. A largura que conta é
        // a do cabeçalho (consulta de contêiner), não a da tela.
        <div data-slot="cabecalho-tematico" data-fundo={fundoEfetivo} className="@container">
          <div className="relative pb-2 @3xl:pb-3">
            <div className="flex flex-col-reverse gap-4 @xl:flex-row @xl:items-start @xl:justify-between @xl:gap-6 @3xl:gap-8">
              <div className="min-w-0 max-w-2xl">{textoDoCabecalho}{acoesAoLado && acoesJuntoDoTexto("texto")}</div>
              {/* Celular: centralizada e 20% menor. Tablet: à direita, até 40% da largura. Computador: no tamanho dela. */}
              <div data-slot="lugar-da-ilustracao" className="flex justify-center @xl:max-w-[40%] @xl:shrink-0 @3xl:max-w-none">
                <div className="flex max-w-[80%] justify-center [zoom:0.8] [&>*]:max-w-full [&_img]:max-w-full [&_svg]:h-auto [&_svg]:max-w-full @xl:max-w-full @xl:[zoom:1]">{ilustracao}</div>
              </div>
            </div>
          </div>
        </div>
      ) : acoesNoPre ? textoComAcoes : textoDoCabecalho}
    </>
  );

  return (
    <header
      ref={raiz}
      data-slot="cabecalho-da-pagina"
      data-variacao={tematico ? "tematico" : "padrao"}
      data-modo={modo}
      data-compacto={compacto || undefined}
      className={cn("relative min-w-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-[var(--duration-slow)]", className)}
    >
      {/* Fundo "pagina": o degradê da marca na largura toda, descendo por trás dos primeiros cards. */}
      {tematico && fundoEfetivo === "pagina" && (
        <span
          aria-hidden
          data-slot="degrade-da-pagina"
          className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-[calc(100%+14rem)] w-[100vw] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(42% 70% at 78% 28%, var(--primary-muted) 0%, color-mix(in srgb, var(--primary-muted) 45%, transparent) 45%, transparent 75%), linear-gradient(180deg, color-mix(in srgb, var(--primary-muted) 45%, transparent) 0%, color-mix(in srgb, var(--primary-muted) 25%, transparent) 55%, transparent 100%)",
          }}
        />
      )}
      {comDegrade ? (
        // Fundo "suave": o degradê da marca sobe até a linha da trilha e das ações e passa um pouco além delas (o
        // mesmo respiro da margem da página), para a trilha e os botões não encostarem na borda colorida.
        <div data-slot="area-do-degrade" className="@container relative isolate">
          <span aria-hidden data-slot="degrade-suave" className="pointer-events-none absolute -inset-x-4 -top-4 bottom-0 -z-10 rounded-xl bg-[radial-gradient(ellipse_at_82%_45%,var(--primary-muted)_0%,color-mix(in_srgb,var(--primary-muted)_60%,transparent)_32%,transparent_68%)] sm:-inset-x-6 sm:-top-6 @3xl:left-1/4" />
          {topoDoCabecalho}
        </div>
      ) : topoDoCabecalho}

      {abas && <div data-slot="abas-da-pagina-lugar" className="mt-6">{abas}</div>}

      {/* Barra flutuante do desenho compacto (celular, tablet e computador com o cabeçalho estreito demais). */}
      {mostrarBarra && destino && createPortal(
        <div
          role="group"
          aria-label={tx.acoesDaPagina}
          data-slot="barra-de-acoes-da-pagina"
          data-desenho={barraDeCelular ? "celular" : "tablet"}
          className={cn(
            "pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]",
            barraEstreita
              ? "pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]"
              : "pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))]",
            // Celular (até 767 px de largura) e computador (a partir de 1280 px, com o cabeçalho estreito demais): a barra
            // ocupa a largura toda; o botão redondo fica à esquerda e a pílula cresce até a borda direita. Uma faixa do
            // fundo da página sobe por trás dos botões, para eles lerem bem sobre o conteúdo. Tablet: os dois à direita.
            barraDeCelular
              ? "justify-start bg-gradient-to-t from-background via-background/85 to-transparent [&>[data-pilula]]:flex-1"
              : "justify-end",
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
