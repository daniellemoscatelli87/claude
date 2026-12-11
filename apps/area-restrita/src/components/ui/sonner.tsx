"use client";

import * as React from "react";
import { CheckCircle2, AlertCircle, Info, Loader2, XCircle, X } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

import { cn } from "./utils";
import { variaveisDoAlerta } from "./alerta-com-acao";

/** Tema atual: segue a classe .dark do documento (sem depender de next-themes). */
function useTemaDoDocumento(): "light" | "dark" {
  const ler = () => (typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light");
  const [tema, setTema] = React.useState<"light" | "dark">(ler);
  React.useEffect(() => {
    const obs = new MutationObserver(() => setTema(ler()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return tema;
}

/** Celular (abaixo de 640 px): o aviso fica no rodapé, perto do polegar; do tablet em diante, no topo. */
function useCelular() {
  const consulta = "(max-width: 639px)";
  const ler = () => typeof window !== "undefined" && window.matchMedia(consulta).matches;
  const [celular, setCelular] = React.useState(ler);
  React.useEffect(() => {
    const mq = window.matchMedia(consulta);
    const mudou = () => setCelular(mq.matches);
    mudou();
    mq.addEventListener("change", mudou);
    return () => mq.removeEventListener("change", mudou);
  }, []);
  return celular;
}

/**
 * Altura do cabeçalho que está no topo da tela (o cabeçalho do site ou a barra do painel), para a faixa do aviso
 * cobri-lo por inteiro. Mede de novo ao rolar e ao mudar o tamanho da tela (o cabeçalho pode encolher ou sumir).
 * Sem cabeçalho no topo, usa --altura-cabecalho ou 64 px.
 */
function useAlturaDoCabecalho(ativo: boolean) {
  const [altura, setAltura] = React.useState(64);
  React.useEffect(() => {
    if (!ativo) return;
    let quadro = 0;
    const medir = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        let baixo = 0;
        document.querySelectorAll<HTMLElement>("header, [data-slot='barra-superior-do-painel']").forEach((el) => {
          if (el.closest("[data-sonner-toaster]")) return;
          const r = el.getBoundingClientRect();
          if (r.height > 0 && r.height <= 120 && r.top <= 1 && r.bottom > 0 && r.width >= window.innerWidth * 0.6) baixo = Math.max(baixo, r.bottom);
        });
        const variavel = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--altura-cabecalho"));
        setAltura(Math.round(baixo || variavel || 64));
      });
    };
    medir();
    window.addEventListener("resize", medir);
    window.addEventListener("scroll", medir, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("resize", medir);
      window.removeEventListener("scroll", medir, { capture: true });
    };
  }, [ativo]);
  return altura;
}

/**
 * Aviso temporário (toast)
 *
 * Conta o resultado de uma ação e some sozinho. Monte <Toaster /> uma vez na raiz do app e chame toast.success(),
 * toast.error(), toast.warning(), toast.info() ou toast.loading() de "sonner" (prefira sempre um tipo: o tipo dá a cor
 * e o ícone).
 *  - Computador e tablet: uma faixa de ponta a ponta no topo da tela, da altura do cabeçalho, cobrindo-o por inteiro,
 *    com o ícone e o texto centralizados e o Fechar ("x") no canto direito. O texto é uma frase só, em negrito, numa
 *    linha: o título e a descrição aparecem juntos, com um ponto entre eles. Por isso, escreva o título sem ponto final
 *    e a descrição como frase completa (ex.: título "Não foi possível salvar", descrição "Verifique a conexão.").
 *    Desce de cima e, no fim do tempo, some subindo.
 *  - Celular: uma barra no rodapé, na largura da tela com 16 px de margem, cantos retos, borda discreta e sombra, com
 *    o ícone e o texto à esquerda e o Fechar à direita; o título em negrito em cima e a descrição embaixo, em cinza.
 *    O ícone fica alinhado com o título (no alto), não com o meio do texto. Sobe de baixo e some descendo.
 *  - Tamanho do texto: no celular, no máximo duas linhas, o título numa e a descrição na outra. Escreva cada um com até
 *    30 caracteres, contando os espaços, para caber numa linha até nos celulares menores. O aviso não corta o texto:
 *    quem garante as duas linhas é a escrita.
 *  - Cor: a mesma linguagem do alerta, com o mesmo sentido: sucesso verde, erro vermelho, aviso âmbar, informação azul.
 *    Fundo claro na cor do tipo, borda na cor do tipo, ícone e texto em negrito na cor de texto do tipo. O carregando
 *    usa o tom de informação.
 *  - Quebra de linha: o texto preenche cada linha até o fim, como todo texto do DS.
 *  - Tempo: uma linha fina no pé, na cor do tipo, cresce da esquerda para a direita (o sentido da leitura) e, quando
 *    chega ao fim, o aviso some; para enquanto o mouse está em cima. Sem a linha no carregando (não tem prazo) e com
 *    "menos movimento".
 *  - Movimento: entra e sai deslizando, com os tempos do DS; com "menos movimento", só aparece e some.
 *  - O Fechar tem 32 px de desenho e 44 px de área de toque no celular.
 * Tudo vem dos tokens do alerta (--success, --error, --warning, --info e as cores de texto), --popover,
 * --shadow-md, --shadow-xl e os tokens de movimento. O arquivo é o mesmo nos dois design systems.
 */
const tom = (t: "sucesso" | "erro" | "aviso" | "info") => variaveisDoAlerta({ tom: t });

const Toaster = ({ duration = 5000, ...props }: ToasterProps) => {
  const tema = useTemaDoDocumento();
  const celular = useCelular();
  const alturaDoCabecalho = useAlturaDoCabecalho(!celular);

  return (
    <Sonner
      theme={tema}
      className="toaster group/toaster"
      position={celular ? "bottom-center" : "top-center"}
      offset={{ top: 0, left: 0, right: 0 }}
      mobileOffset={{ bottom: 16, left: 16, right: 16 }}
      duration={duration}
      closeButton
      icons={{
        success: <CheckCircle2 aria-hidden />,
        error: <XCircle aria-hidden />,
        warning: <AlertCircle aria-hidden />,
        info: <Info aria-hidden />,
        loading: <Loader2 aria-hidden className="animate-spin motion-reduce:animate-none" />,
        close: <X aria-hidden />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: cn(
            "[--aviso-tinta:color-mix(in_oklab,var(--alerta-cor)_calc(var(--alerta-fundo)+5%),transparent)]",
            "relative flex w-full items-center gap-3 overflow-hidden text-wrap bg-popover bg-[image:linear-gradient(var(--aviso-tinta),var(--aviso-tinta))] py-3 pr-14 pl-4 text-left font-sans text-body-sm leading-5",
            // Computador: faixa do topo, da altura do cabeçalho, centralizada, com borda só embaixo e sombra leve.
            "sm:min-h-[var(--aviso-altura)] sm:justify-center sm:border-b sm:border-[color:color-mix(in_oklab,var(--alerta-cor)_35%,transparent)] sm:pl-14 sm:shadow-[var(--shadow-md)]",
            // Celular: barra de cantos retos, borda discreta e sombra mais forte (ela fica perto do pé da tela).
            "max-sm:items-start max-sm:border max-sm:border-[color:color-mix(in_oklab,var(--alerta-cor)_18%,transparent)] max-sm:shadow-[var(--shadow-xl)]",
            // Linha do tempo: cresce da esquerda para a direita no tempo do aviso e para com o mouse em cima.
            "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:bg-[color:var(--alerta-cor)] after:opacity-70 after:content-['']",
            "after:animate-[ds-progresso_var(--aviso-duracao)_linear_both] group-hover/toaster:after:[animation-play-state:paused] motion-reduce:after:hidden",
          ),
          icon: "!m-0 max-sm:!-mt-0.5 flex !size-6 shrink-0 items-center justify-center text-[color:var(--alerta-texto)] [&>svg]:!size-6",
          // Computador: título e descrição numa frase só (ponto entre eles), em negrito; celular: um embaixo do outro.
          content: "flex min-w-0 flex-col gap-0.5 max-sm:flex-1 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-1 sm:gap-y-0",
          title: "font-bold text-[color:var(--alerta-texto)] sm:text-body sm:leading-6 sm:[&:has(+[data-description])]:after:content-['.']",
          description: "text-muted-foreground sm:text-body sm:leading-6 sm:font-bold sm:text-[color:var(--alerta-texto)]",
          closeButton:
            "!absolute !top-1/2 !right-3 !left-auto !flex !size-8 !-translate-y-1/2 !transform-none items-center justify-center rounded-full !border-0 !bg-transparent text-[color:var(--alerta-texto)] transition-colors duration-[var(--duration-fast)] hover:!bg-[color:color-mix(in_oklab,var(--alerta-cor)_12%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none toque:after:absolute toque:after:top-1/2 toque:after:left-1/2 toque:after:size-11 toque:after:-translate-x-1/2 toque:after:-translate-y-1/2 toque:after:content-[''] [&>svg]:size-4",
          actionButton:
            "shrink-0 rounded-full bg-[color:color-mix(in_srgb,var(--alerta-cor)_var(--alerta-base),var(--card))] px-3 py-1 text-body-sm font-semibold text-[color:color-mix(in_srgb,var(--alerta-texto)_70%,var(--foreground))]",
          success: tom("sucesso"),
          error: tom("erro"),
          warning: tom("aviso"),
          info: tom("info"),
          loading: cn(tom("info"), "after:hidden"),
          // Sem tipo: tom de informação, só nesse caso (uma classe "default" somaria com a do tipo e misturaria as cores).
          default:
            "data-[type=default]:[--alerta-cor:var(--info)] data-[type=default]:[--alerta-texto:var(--info-text)] data-[type=default]:[--alerta-icone:var(--info)] data-[type=default]:[--alerta-fundo:7%] data-[type=default]:[--alerta-base:18%]",
        },
      }}
      style={
        {
          "--width": "100%",
          "--aviso-duracao": `${duration}ms`,
          "--aviso-altura": `${alturaDoCabecalho}px`,
          // A biblioteca declara as próprias cores de texto com estes mesmos nomes; "inherit" devolve as cores dos tokens.
          "--success-text": "inherit",
          "--info-text": "inherit",
          "--warning-text": "inherit",
          "--error-text": "inherit",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
