import * as React from "react";
import { Quote } from "lucide-react";
import { cn } from "./utils";
import { Avaliacao } from "./avaliacao";
import { Dica } from "./tooltip";
import { cargoCortado } from "./ligar-cargo-do-depoimento";

/**
 * CardDeDepoimento (depoimento de cliente, par ou de quem usou a plataforma)
 *
 * O cartão padrão de depoimento nos dois design systems: o ícone de aspas, o
 * depoimento em cima e, depois de um divisor, a pessoa (foto ou iniciais, nome, cargo e, opcional, a origem, como
 * "Recomendação no LinkedIn"). No Dani Moscatelli, os depoimentos da página inicial (`testimonial-card`) e das páginas
 * de apresentação; no FindLook, o feedback de quem usou a plataforma, com o perfil ("Cliente" ou "Loja parceira"), a
 * loja e a nota. Use dentro do Carousel (um por vez no celular, dois no tablet, três no computador) ou numa GradeDeCards.
 *
 * Uma fonte só do desenho: as classes .ds-card-depoimento e suas partes (theme.css, bloco "@ds-css-puro"). Este
 * componente só monta o HTML com elas; as páginas em HTML puro usam as mesmas classes (ver a documentação).
 *
 * - Card do DS só com borda (sem sombra parada). Mesma altura: os cards lado a lado (grade, trilha ou carrossel) têm
 *   sempre a altura do maior depoimento; a pessoa fica presa embaixo, então os divisores ficam na mesma linha. Numa
 *   GradeDeCards, use layout="grade" (a troca automática para lista não vale para depoimentos).
 * - Aspas em cinza (ícone decorativo). Hover (só com mouse) e foco pelo teclado dentro do card: a borda fica mais
 *   forte e o brilho do Shine Border corre por ela; no toque, nada; com "menos movimento", a borda fica parada na cor
 *   da marca.
 * - Cargo em uma linha, com reticências. Quando não cabe, o texto inteiro aparece na Dica do DS (mouse, teclado e
 *   toque); o cargo só recebe foco quando está cortado. Leitores de tela leem o cargo inteiro de qualquer jeito.
 * - Depoimento num <blockquote>; trechos em <strong> ficam no texto principal. Pessoa num <figcaption>.
 * - perfil: "consumidor" (selo "Cliente") ou "lojista" (selo "Loja parceira"), na etiqueta de tema (.ds-etiqueta-tema).
 * - loja: o nome da loja, na linha do cargo. nota: a nota de 1 a 5 que a pessoa deu, na Avaliacao do DS (estrela e
 *   número), no alto à direita.
 * - Não invente depoimentos nem notas: o conteúdo vem do produto, com autorização de quem escreveu.
 */

export type PerfilDoDepoimento = "consumidor" | "lojista";

export type CardDeDepoimentoProps = Omit<React.ComponentProps<"figure">, "children"> & {
  nome: string;
  cargo?: string;
  /** URL da foto (quadrada). Sem foto, aparecem as iniciais. */
  foto?: string;
  /** Origem do depoimento ("Recomendação no LinkedIn"). */
  origem?: React.ReactNode;
  /** Quem escreveu: "consumidor" (selo "Cliente") ou "lojista" (selo "Loja parceira"). */
  perfil?: PerfilDoDepoimento;
  /** Nome da loja (para lojistas), na linha do cargo. */
  loja?: string;
  /** Nota de 1 a 5 dada pela pessoa (Avaliacao do DS). */
  nota?: number;
  children: React.ReactNode;
};

const SELO_DO_PERFIL: Record<PerfilDoDepoimento, string> = { consumidor: "Cliente", lojista: "Loja parceira" };

const iniciais = (nome: string) => nome.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join("").toUpperCase();

/** O cargo em uma linha; cortado, ganha foco e a Dica com o texto inteiro. */
function CargoDoDepoimento({ texto }: { texto: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [cortado, setCortado] = React.useState(false);
  const [aberto, setAberto] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ligado = true;
    const medir = () => { if (ligado) setCortado(cargoCortado(el)); };
    medir();
    const observador = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(medir);
    observador?.observe(el);
    if (typeof document !== "undefined" && document.fonts?.ready) document.fonts.ready.then(medir);
    return () => { ligado = false; observador?.disconnect(); };
  }, [texto]);
  return (
    <Dica texto={texto} aberto={cortado && aberto} onAbertoChange={setAberto}>
      <span ref={ref} className="ds-card-depoimento__cargo" tabIndex={cortado ? 0 : undefined}>{texto}</span>
    </Dica>
  );
}

function CardDeDepoimento({ nome, cargo, foto, origem, perfil, loja, nota, children, className, ...props }: CardDeDepoimentoProps) {
  const linha = [cargo, loja].filter(Boolean).join(" · ");
  return (
    <figure data-slot="card-de-depoimento" className={cn("ds-card-depoimento", className)} {...props}>
      <blockquote className="ds-card-depoimento__texto">
        <span className="ds-card-depoimento__topo">
          <Quote aria-hidden="true" className="ds-card-depoimento__aspas" />
          {typeof nota === "number" && <Avaliacao nota={nota} fonte="dada por quem escreveu" />}
        </span>
        {children}
      </blockquote>
      <figcaption className="ds-card-depoimento__pessoa">
        {foto ? (
          <img src={foto} alt="" loading="lazy" className="ds-card-depoimento__foto" />
        ) : (
          <span aria-hidden="true" className="ds-card-depoimento__iniciais">{iniciais(nome)}</span>
        )}
        <span className="ds-card-depoimento__quem">
          <span className="ds-card-depoimento__nome">{nome}</span>
          {linha && <CargoDoDepoimento texto={linha} />}
          {origem && <span className="ds-card-depoimento__origem">{origem}</span>}
          {perfil && (
            <span className="ds-card-depoimento__perfil">
              {/* Quem escreveu é uma categoria, não um estado: etiqueta de tema. */}
              <span className="ds-etiqueta-tema">{SELO_DO_PERFIL[perfil]}</span>
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

export { CardDeDepoimento };
