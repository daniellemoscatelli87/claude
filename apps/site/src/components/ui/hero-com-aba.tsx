"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "./utils";
import { rolarAte } from "./menu-de-ancoras";
import { ligarHeroComAba, secaoDeDestino } from "./ligar-hero-com-aba";

// No servidor não existe layout: useEffect lá, useLayoutEffect no navegador (a medida entra antes da pintura).
const useLayoutSeguro = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * HeroComAba e AbaSaibaMais (hero com a aba "Saiba mais")
 *
 * O hero de sites e landing pages: um painel
 * grande e arredondado com uma aba branca recortada no centro da base, com "Saiba mais" e a seta numa cápsula. A aba
 * tem a cor da seção seguinte, então ela e a seção viram uma peça só.
 *
 * - Computador (a partir de 1024 px): painel com 16 px de respiro em volta e cantos de 32 px; aba de 320 × 56 com o
 *   topo em cantos de 40 px, texto de 16 px e cápsula de 20 × 32. A aba sobe da base ao abrir a página e leva à seção
 *   seguinte com rolagem suave (instantânea com "menos movimento"), pondo o foco nela.
 * - Celular e tablet: o hero vai de ponta a ponta; a seção seguinte é um cartão branco com cantos de 28 px e a aba
 *   pequena (132 × 28, texto de 12 px) no centro, com área de toque de 44 px.
 * - Dois estados no celular e no tablet (sobePorCima, o padrão): na abertura, o hero termina exatamente na dobra (a
 *   borda de baixo da tela) e só aparecem a aba "Saiba mais ↓" e a borda arredondada do cartão, sem nada da seção
 *   seguinte. Tocar na aba, ou deslizar ou rolar para cima no hero, faz o cartão subir sozinho, num movimento só (tokens
 *   --duration-xslow e --ease-in-out), e grudar com o topo a 8 px abaixo do cabeçalho (--hero-folga). Não há arraste
 *   gradual. Grudado, o conteúdo do cartão rola por baixo da borda dele e a aba mostra "Saiba mais ↑"; tocar nela, ou
 *   voltar ao começo do conteúdo e puxar para baixo, devolve tudo ao estado inicial, também num movimento só. Com "menos
 *   movimento", as duas passagens são instantâneas. A aba é um botão com aria-expanded: ao abrir, o foco vai para a
 *   seção do cartão; ao fechar, volta para a aba.
 * - alvo: id da seção que recebe o foco ("#sobre"); sem ele, o elemento logo depois do hero.
 * - corDaAba: cor da seção seguinte, por token (padrão: var(--card), o branco). fundo: cor do painel (padrão: o cinza
 *   do fundo da página).
 * - telaCheia (padrão): o painel ocupa a primeira tela e a aba fica na dobra, nunca no meio. No celular e no tablet, a
 *   altura é a da tela visível (100svh, com 100vh de reserva) menos o que fica acima do hero (o cabeçalho do site); numa
 *   caixa com rolagem própria (raiz), a altura da caixa nessa conta. No computador, a primeira tela menos o respiro.
 * - espiada: exceção. Deixa 96 px da seção seguinte à mostra na dobra (--hero-espiada). Use só quando a página pede
 *   essa espiada; no padrão, na dobra só aparece a aba.
 * - topo: altura do que fica acima do hero na primeira tela. "auto" (padrão) mede a distância do hero ao começo da
 *   página (0 quando o cabeçalho flutua por cima do hero); em CSS puro, a variável --altura-cabecalho.
 * - deslocamento: altura do cabeçalho fixo, abaixo do qual o cartão gruda ("auto": a maior entre o topo e a altura do
 *   cabeçalho do site, --altura-cabecalho).
 * - tela: força o desenho de celular ou de computador (demonstrações).
 *
 * Classes de CSS puro (páginas em HTML): .ds-hero-com-aba > .ds-hero-com-aba-painel > a.ds-aba-saiba-mais com
 * span.ds-aba-saiba-mais-seta; com data-sobe, logo depois do hero, div.ds-hero-com-aba-tampa com a aba do celular
 * (data-aberto no estado grudado), ligados por ligarHeroComAba() (ui/ligar-hero-com-aba.ts), a mesma função que este
 * componente usa. Mesma API no DS FindLook.
 */

type Raiz = React.RefObject<HTMLElement | null>;

function SetaDaAba() {
  return (
    <span className="ds-aba-saiba-mais-seta" aria-hidden>
      <ArrowDown strokeWidth={2} />
    </span>
  );
}

export type AbaSaibaMaisProps = Omit<React.ComponentProps<"a">, "children"> & {
  rotulo?: string;
  /** id da seção de destino ("#sobre"). Sem ele, a seção logo depois do hero. */
  alvo?: string;
  raiz?: Raiz;
  deslocamento?: number | "auto";
};

/** A aba como link (a do painel: computador, ou celular sem sobePorCima): rolagem suave até a seção, que recebe o foco. */
function AbaSaibaMais({ rotulo = "Saiba mais", alvo, raiz, deslocamento = "auto", href, onClick, className, ...props }: AbaSaibaMaisProps) {
  const destino = alvo ?? href;
  const ir = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    const el = secaoDeDestino(destino, raiz?.current ?? null, e.currentTarget.closest(".ds-hero-com-aba"));
    if (!el) return;
    e.preventDefault();
    rolarAte(el, { raiz, deslocamento });
  };
  return (
    <a data-slot="aba-saiba-mais" href={destino ?? "#"} onClick={ir} className={cn("ds-aba-saiba-mais", className)} {...props}>
      {rotulo}
      <SetaDaAba />
    </a>
  );
}

export type HeroComAbaProps = React.ComponentProps<"section"> & {
  rotulo?: string;
  alvo?: string;
  corDaAba?: string;
  fundo?: string;
  telaCheia?: boolean;
  /** Exceção: deixa 96 px da seção seguinte à mostra na dobra (padrão: não). */
  espiada?: boolean;
  tela?: "auto" | "celular" | "computador";
  raiz?: Raiz;
  deslocamento?: number | "auto";
  /** No celular e no tablet, o hero fica parado atrás e o cartão da seção seguinte sobe por cima dele, em dois
   *  estados: na dobra ou grudado abaixo do cabeçalho (padrão: sim). */
  sobePorCima?: boolean;
  /** Altura do que fica acima do hero na primeira tela (o cabeçalho do site), para a aba cair na dobra. "auto" (padrão)
   *  mede a distância do hero ao começo da página ou da caixa com rolagem própria. */
  topo?: number | "auto";
  /** Classes do painel arredondado (o fundo, o respiro interno do conteúdo). */
  classNamePainel?: string;
};

function HeroComAba({
  rotulo,
  alvo,
  corDaAba,
  fundo,
  telaCheia = true,
  espiada = false,
  tela = "auto",
  raiz,
  deslocamento,
  topo = "auto",
  sobePorCima = true,
  classNamePainel,
  className,
  style,
  children,
  ...props
}: HeroComAbaProps) {
  const vars = {
    ...(corDaAba ? { "--hero-aba-cor": corDaAba } : {}),
    ...(fundo ? { "--hero-fundo": fundo } : {}),
  } as React.CSSProperties;
  const refHero = React.useRef<HTMLElement>(null);
  const tamp = tela === "auto" ? undefined : tela;
  const textoDaAba = rotulo ?? "Saiba mais";

  /* O comportamento (a aba na dobra, os dois estados do cartão no celular e no tablet) vem de ligarHeroComAba, a mesma
     função das páginas de HTML puro. A caixa (raiz) recebe a ref depois dos filhos: quando ainda não existe, a ligação
     espera o próximo quadro (antes da pintura). */
  useLayoutSeguro(() => {
    const hero = refHero.current;
    if (!hero) return;
    let desligar: (() => void) | null = null;
    const ligar = () => {
      desligar = ligarHeroComAba(hero, { raiz: raiz?.current ?? null, alvo, deslocamento: deslocamento ?? "auto", topo, ligarAba: false });
    };
    let quadro = 0;
    if (raiz && !raiz.current) quadro = requestAnimationFrame(ligar);
    else ligar();
    return () => {
      cancelAnimationFrame(quadro);
      desligar?.();
    };
  }, [raiz, telaCheia, sobePorCima, deslocamento, topo, alvo]);

  const idDoAlvo = alvo?.startsWith("#") && alvo.length > 1 ? alvo.slice(1) : undefined;

  return (
    <>
      <section
        ref={refHero}
        data-slot="hero-com-aba"
        data-tela={tamp}
        data-tela-cheia={telaCheia ? "" : undefined}
        data-espiada={espiada ? "" : undefined}
        data-sobe={sobePorCima ? "" : undefined}
        className={cn("ds-hero-com-aba", className)}
        style={{ ...vars, ...style }}
        {...props}
      >
        <div className={cn("ds-hero-com-aba-painel", classNamePainel)}>
          {children}
          <AbaSaibaMais rotulo={rotulo} alvo={alvo} raiz={raiz} deslocamento={deslocamento} />
        </div>
      </section>
      {sobePorCima && (
        // Celular e tablet: a borda arredondada do cartão da seção seguinte, com a aba (um botão que abre e fecha o cartão).
        <div data-slot="hero-com-aba-tampa" data-tela={tamp} data-sobe="" className="ds-hero-com-aba-tampa" style={vars}>
          <button
            type="button"
            data-slot="aba-saiba-mais"
            data-alvo-compacto=""
            className="ds-aba-saiba-mais"
            aria-controls={idDoAlvo}
          >
            {textoDaAba}
            <SetaDaAba />
          </button>
        </div>
      )}
    </>
  );
}

export { HeroComAba, AbaSaibaMais };
