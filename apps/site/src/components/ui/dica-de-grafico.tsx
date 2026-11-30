"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { classeDoBalao, SetaDoBalao } from "./tooltip";
import { cn } from "./utils";

/**
 * DicaDeGrafico (tipo 4 do padrão de balões, decisão da dona do produto, 29 e 30/11/2026): o valor do ponto, da barra
 * ou da fatia, com a cor da série, no mesmo balão dos outros tipos (branco, borda fina, cantos de 12 px, sombra média e
 * a seta com borda apontando para o ponto). Três peças, todas daqui:
 *
 * - `DicaDeGrafico`: o balão (título opcional e uma linha por série: cor, nome e valor). Para quem posiciona à mão.
 * - `ConteudoDaDicaDeGrafico` + `propsDaDicaDeGrafico`: o mesmo balão no Recharts, centrado acima do ponto:
 *     <Tooltip {...propsDaDicaDeGrafico} content={<ConteudoDaDicaDeGrafico formatar={v => `${v} lojas`} />} />
 *   (o Recharts exige o próprio <Tooltip> como filho do gráfico; por isso as props vêm prontas, e não um componente).
 * - `DicasDoGrafico`: para os gráficos em SVG do DS. Cada parte com `data-dica="Novembro\nVisualizações: 1.284"` (a
 *   primeira linha vira o título quando há mais de uma) e, se quiser, `data-dica-cor="var(--chart-1)"` mostra o balão
 *   ao passar o mouse e ao tocar (fecha ao tocar fora, no Esc e ao rolar). Ponha <DicasDoGrafico /> dentro do bloco do
 *   gráfico (dentro do <svg>, <DicasDoGrafico emSvg />). No lugar do <title> e do atributo title, que viravam o balão
 *   do navegador.
 *
 * Acessibilidade: o balão repete o que o gráfico já diz por escrito (o resumo do aria-label e a tabela dos dados), por
 * isso fica fora dos leitores de tela; nenhum número existe só no balão.
 */

type LinhaDaDica = { rotulo?: React.ReactNode; valor: React.ReactNode; cor?: string };

type DicaDeGraficoProps = {
  titulo?: React.ReactNode;
  linhas: LinhaDaDica[];
  /** A seta embaixo, no centro (padrão) ou deslocada (px a partir do centro), ou sem seta. */
  seta?: boolean;
  deslocamentoDaSeta?: number;
  className?: string;
  style?: React.CSSProperties;
};

const DicaDeGrafico = React.forwardRef<HTMLDivElement, DicaDeGraficoProps>(function DicaDeGrafico(
  { titulo, linhas, seta = true, deslocamentoDaSeta = 0, className, style },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="dica-de-grafico"
      className={cn(classeDoBalao, "pointer-events-none relative w-max max-w-64 px-3 py-2 text-body-sm leading-5", className)}
      style={style}
    >
      {titulo != null && titulo !== "" && <p className="m-0 font-semibold text-foreground">{titulo}</p>}
      <ul className="m-0 list-none space-y-1 p-0">
        {linhas.map((l, i) => (
          <li key={i} className="flex items-center gap-2 text-muted-foreground">
            {l.cor && <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: l.cor }} />}
            {l.rotulo != null && l.rotulo !== "" && <span className="min-w-0">{l.rotulo}</span>}
            <span className="ml-auto pl-2 font-semibold tabular-nums text-foreground">{l.valor}</span>
          </li>
        ))}
      </ul>
      {seta && (
        <SetaDoBalao
          className="absolute top-full -mt-px"
          style={{ left: `calc(50% + ${deslocamentoDaSeta}px)`, transform: "translateX(-50%)" }}
        />
      )}
    </div>
  );
});

/** Texto de um data-dica em título e linhas: "Novembro\nVisualizações: 1.284". */
function lerDica(texto: string, cor?: string): { titulo?: string; linhas: LinhaDaDica[] } {
  const partes = texto.split("\n").map((p) => p.trim()).filter(Boolean);
  const titulo = partes.length > 1 ? partes.shift() : undefined;
  const linhas = partes.map((p, i) => {
    const corte = p.lastIndexOf(": ");
    const linha: LinhaDaDica = corte > 0 ? { rotulo: p.slice(0, corte), valor: p.slice(corte + 2) } : { valor: p };
    if (i === 0 && cor) linha.cor = cor;
    return linha;
  });
  return { titulo, linhas };
}

type Aberta = { texto: string; cor?: string; x: number; y: number };

/**
 * Mostra a DicaDeGrafico das partes com `data-dica` do bloco em que está (o elemento pai). Mouse: ao passar; toque: ao
 * tocar, e fecha ao tocar fora; Esc e rolagem fecham. O balão vai para o fim da página (portal), por cima de tudo.
 */
function DicasDoGrafico({ emSvg = false }: { emSvg?: boolean } = {}) {
  // A marca é só um ponto de apoio para achar o bloco do gráfico (o pai dela): <span> no HTML, <g> dentro do <svg>.
  const marca = React.useRef<Element | null>(null);
  const balao = React.useRef<HTMLDivElement>(null);
  const [aberta, setAberta] = React.useState<Aberta | null>(null);
  const [ajuste, setAjuste] = React.useState(0);

  React.useEffect(() => {
    const bloco = marca.current?.parentElement;
    if (!bloco) return;
    const achar = (alvo: EventTarget | null) => {
      const el = alvo instanceof Element ? alvo.closest("[data-dica]") : null;
      return el && bloco.contains(el) ? el : null;
    };
    const mostrar = (el: Element) => {
      const r = el.getBoundingClientRect();
      setAberta({ texto: el.getAttribute("data-dica") ?? "", cor: el.getAttribute("data-dica-cor") ?? undefined, x: r.left + r.width / 2, y: r.top });
    };
    const sobre = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = achar(e.target);
      if (el) mostrar(el);
      else setAberta(null);
    };
    const sai = (e: PointerEvent) => { if (e.pointerType !== "touch") setAberta(null); };
    const toque = (e: PointerEvent) => {
      if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
      const el = achar(e.target);
      if (el) mostrar(el);
      else setAberta(null);
    };
    const fechar = () => setAberta(null);
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") setAberta(null); };
    bloco.addEventListener("pointerover", sobre);
    bloco.addEventListener("pointerleave", sai);
    document.addEventListener("pointerdown", toque, true);
    document.addEventListener("keydown", tecla);
    window.addEventListener("scroll", fechar, true);
    window.addEventListener("resize", fechar);
    return () => {
      bloco.removeEventListener("pointerover", sobre);
      bloco.removeEventListener("pointerleave", sai);
      document.removeEventListener("pointerdown", toque, true);
      document.removeEventListener("keydown", tecla);
      window.removeEventListener("scroll", fechar, true);
      window.removeEventListener("resize", fechar);
    };
  }, []);

  // O balão nunca sai da tela: se encostar numa borda, ele desliza para dentro e a seta continua no ponto.
  React.useLayoutEffect(() => {
    if (!aberta || !balao.current) { setAjuste(0); return; }
    const largura = balao.current.offsetWidth;
    const min = 8 + largura / 2, max = window.innerWidth - 8 - largura / 2;
    const x = Math.min(Math.max(aberta.x, min), Math.max(min, max));
    setAjuste(x - aberta.x);
  }, [aberta]);

  const conteudo = aberta ? lerDica(aberta.texto, aberta.cor) : null;
  return (
    <>
      {emSvg ? <g ref={marca as React.Ref<SVGGElement>} aria-hidden /> : <span ref={marca as React.Ref<HTMLSpanElement>} hidden />}
      {aberta && conteudo && typeof document !== "undefined" &&
        createPortal(
          <div
            aria-hidden
            data-slot="dicas-do-grafico"
            className="pointer-events-none fixed z-50"
            style={{ left: aberta.x + ajuste, top: aberta.y, transform: "translate(-50%, calc(-100% - 12px))" }}
          >
            <DicaDeGrafico ref={balao} titulo={conteudo.titulo} linhas={conteudo.linhas} deslocamentoDaSeta={-ajuste} className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95" />
          </div>,
          document.body,
        )}
    </>
  );
}

type ItemDoRecharts = { name?: React.ReactNode; dataKey?: string | number; value?: number | string; color?: string; fill?: string; stroke?: string; payload?: Record<string, unknown> };

type ConteudoDaDicaDeGraficoProps = {
  active?: boolean;
  payload?: ItemDoRecharts[];
  label?: React.ReactNode;
  /** Formata o valor de cada série (padrão: número em pt-BR). */
  formatar?: (valor: number | string, nome: React.ReactNode) => React.ReactNode;
  /** Formata o título (o rótulo do eixo: "Nov", "Semana 3"). */
  formatarTitulo?: (rotulo: React.ReactNode) => React.ReactNode;
  /** Nome de cada série pela chave (dataKey), quando o nome do dado não é o que a pessoa lê. */
  nomes?: Record<string, React.ReactNode>;
  /** Esconde o nome da série (gráfico de uma série só, em que o título já diz tudo). */
  semNome?: boolean;
};

const numeroPt = new Intl.NumberFormat("pt-BR");

/** O conteúdo do balão no Recharts. Use com propsDaDicaDeGrafico, que põe o balão centrado acima do ponto. */
function ConteudoDaDicaDeGrafico({ active, payload, label, formatar, formatarTitulo, nomes, semNome }: ConteudoDaDicaDeGraficoProps) {
  if (!active || !payload?.length) return null;
  const linhas = payload
    .filter((p) => p.value != null)
    .map((p) => ({
      rotulo: semNome ? undefined : (nomes?.[String(p.dataKey)] ?? p.name),
      valor: formatar ? formatar(p.value!, p.name) : typeof p.value === "number" ? numeroPt.format(p.value) : p.value,
      cor: p.color ?? (p.payload?.fill as string | undefined) ?? p.fill ?? p.stroke,
    }));
  return (
    <div style={{ transform: "translate(-50%, calc(-100% - 12px))" }}>
      <DicaDeGrafico titulo={formatarTitulo ? formatarTitulo(label) : label} linhas={linhas} />
    </div>
  );
}

// Em tela de toque (sem mouse), o Recharts só mostra o balão ao arrastar o dedo; com "click", ele abre no toque.
const semMouse = typeof window !== "undefined" && !!window.matchMedia?.("(hover: none)").matches;

/**
 * Props prontas para o <Tooltip> do Recharts: balão acima do ponto, sem o salto de posição e sem animação; no toque,
 * abre ao tocar (trigger "click").
 */
const propsDaDicaDeGrafico = {
  trigger: (semMouse ? "click" : "hover") as "click" | "hover",
  offset: 0,
  allowEscapeViewBox: { x: true, y: true },
  isAnimationActive: false,
  wrapperStyle: { zIndex: 30, pointerEvents: "none" as const, outline: "none" },
};

export { DicaDeGrafico, DicasDoGrafico, ConteudoDaDicaDeGrafico, propsDaDicaDeGrafico, lerDica };
export type { DicaDeGraficoProps, LinhaDaDica, ConteudoDaDicaDeGraficoProps };
