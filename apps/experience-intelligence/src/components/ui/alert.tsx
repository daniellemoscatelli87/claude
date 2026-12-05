import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { CircleAlert, CircleCheck, Info, CircleX } from "lucide-react";

import { cn } from "./utils";

/**
 * Alerta (padrão de todos os alertas)
 *
 * Mesma aparência do Alerta com ação (ui/alerta-com-acao): cantos de 16 px, respiro de 20 × 22 px, borda na cor do
 * estado a 22%, fundo do card com a cor do estado a 7% (9% no aviso), o svg filho vira o ícone com base
 * (caixa de 44 px, cantos --radius-md, base na cor do estado a 18% ou 30% no aviso, ícone de 20 px na cor de ícone
 * do estado), título de 15 px em negrito e o resto em 14 px. A base do ícone mistura a cor do estado com o card em sRGB
 * (como a tinta do fundo): misturada em oklab, o rosa do DS FindLook puxava para o vermelho e parecia de outra paleta. A API não muda: <Alert> com um svg, <AlertTitle> e
 * <AlertDescription>. Para pedir uma ação de quem lê, use o AlertaComAcao.
 * role: "alert" para aviso, erro e destructive; "status" para os demais (dá para trocar pela prop role).
 *
 * Cor do texto: a do tom do alerta, no título e na descrição: erro --error-text, aviso --warning-text, informação
 * --info-text e sucesso --success-text (4,5:1 ou mais no fundo de cada alerta, nos temas claro e escuro). O alerta
 * neutro continua com --foreground no título e --muted-foreground na descrição. Peso (decisão da dona do produto,
 * 01/12/2026): o título em negrito (o peso dos títulos do DS), para se separar bem da descrição, que fica em peso
 * regular; um <strong> dentro da descrição também em negrito. Igual em todos os alertas e no AlertaComAcao.
 * Mensagem (o padrão de todo alerta): um TÍTULO curto, em negrito, que diz o que aconteceu (AlertTitle), e uma
 * DESCRIÇÃO em peso regular, que diz o que a pessoa pode fazer (AlertDescription). Exemplo: "Sem conexão com o
 * servidor" + "Confira sua internet e tente novamente." Uma frase só, em negrito ou em peso regular, não é o padrão.
 * Exceções (a API continua aceitando as duas):
 *  - só o título: quando não há nada a fazer e uma descrição inventaria conteúdo ("Alterações salvas"). O título
 *    ocupa as duas linhas da grade e fica centralizado na altura do ícone;
 *  - só a descrição: para uma nota de apoio que não conta um acontecimento (por exemplo, o destaque da lateral do
 *    cadastro). A frase fica em peso regular, na cor da mensagem principal, centralizada na altura do ícone, com
 *    quebra de linha equilibrada (text-pretty).
 * Texto de apoio do alerta neutro: --muted-foreground.
 */
const alertVariants = cva(
  [
    "[--alerta-tinta:color-mix(in_oklab,var(--alerta-cor)_var(--alerta-fundo),transparent)]",
    "[--alerta-texto-apoio:color-mix(in_oklab,var(--muted-foreground)_85%,var(--foreground))]",
    "relative w-full rounded-lg border border-[color:color-mix(in_oklab,var(--alerta-cor)_22%,transparent)] bg-card bg-[image:linear-gradient(var(--alerta-tinta),var(--alerta-tinta))] px-6 py-5 text-left text-body-sm leading-5 text-foreground",
    "grid grid-cols-[0_1fr] items-start has-[>svg]:grid-cols-[2.75rem_1fr] has-[>svg]:gap-x-4",
    "[&>svg]:row-span-2 [&>svg]:box-border [&>svg]:size-11 [&>svg]:shrink-0 [&>svg]:rounded-md [&>svg]:p-3 [&>svg]:bg-[color:color-mix(in_srgb,var(--alerta-cor)_var(--alerta-base),var(--card))] [&>svg]:text-[color:var(--alerta-icone)]",
  ],
  {
    variants: {
      variant: {
        // Neutro: borda e fundo do card, base cinza com ícone cinza (padrão da base do ícone neutra)
        default:
          "border-border bg-none text-card-foreground [--alerta-texto-apoio:var(--muted-foreground)] [&>svg]:bg-muted [&>svg]:text-muted-foreground",
        destructive:
          "[--alerta-cor:var(--error)] [--alerta-icone:var(--error-text)] [--alerta-texto-principal:var(--error-text)] [--alerta-texto-apoio:var(--error-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        success: "[--alerta-cor:var(--success)] [--alerta-icone:var(--success)] [--alerta-texto-principal:var(--success-text)] [--alerta-texto-apoio:var(--success-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        info: "[--alerta-cor:var(--info)] [--alerta-icone:var(--info)] [--alerta-texto-principal:var(--info-text)] [--alerta-texto-apoio:var(--info-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        warning: "[--alerta-cor:var(--warning)] [--alerta-icone:var(--warning-text)] [--alerta-texto-principal:var(--warning-text)] [--alerta-texto-apoio:var(--warning-text)] [--alerta-fundo:9%] [--alerta-base:30%]",
        error: "[--alerta-cor:var(--error)] [--alerta-icone:var(--error-text)] [--alerta-texto-principal:var(--error-text)] [--alerta-texto-apoio:var(--error-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/**
 * tom: o mesmo alerta em português e com o ícone do estado já colocado, para a mesma mensagem ter sempre
 * o mesmo sinal (semiótica). "neutro" Info cinza · "info" Info · "sucesso" CircleCheck · "aviso" CircleAlert ("!" no círculo) ·
 * "erro" CircleX ("X" no círculo; mapa único dos dois DS). Se você passar um svg filho, ele vale no lugar do ícone padrão; `icone`
 * troca o ícone (ou `icone={false}` tira), como no DS FindLook. Com `tom`, `variant` é ignorado.
 *   <Alert tom="erro"><AlertTitle>Sem conexão com o servidor</AlertTitle><AlertDescription>Confira sua internet e tente novamente.</AlertDescription></Alert>
 */
type TomDoAlerta = "neutro" | "info" | "sucesso" | "aviso" | "erro";
const DO_TOM: Record<TomDoAlerta, { variant: NonNullable<VariantProps<typeof alertVariants>["variant"]>; Icone: React.ElementType }> = {
  neutro: { variant: "default", Icone: Info },
  info: { variant: "info", Icone: Info },
  sucesso: { variant: "success", Icone: CircleCheck },
  aviso: { variant: "warning", Icone: CircleAlert },
  erro: { variant: "error", Icone: CircleX },
};

function Alert({
  className,
  variant: variantProp,
  icone,
  tom,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants> & { tom?: TomDoAlerta; icone?: React.ReactNode | false }) {
  const variant = tom ? DO_TOM[tom].variant : variantProp;
  const urgente = variant === "warning" || variant === "error" || variant === "destructive";
  const temIcone = React.Children.toArray(children).some(c => React.isValidElement(c) && c.type !== AlertTitle && c.type !== AlertDescription && typeof c.type !== "string" ? true : React.isValidElement(c) && c.type === "svg");
  const Icone = tom ? DO_TOM[tom].Icone : null;
  return (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      data-tom={tom}
      role={urgente ? "alert" : "status"}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {Icone && icone !== false && !temIcone && (icone ?? <Icone aria-hidden />)}
      {children}
    </div>
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 pt-1 text-body font-bold leading-[1.35] text-[color:var(--alerta-texto-principal,var(--foreground))]",
        // Só o título (exceção: nada a fazer): ocupa as duas linhas da grade e fica centralizado na altura do ícone.
        "[[data-slot=alert]:not(:has(>[data-slot=alert-description]))>&]:row-span-2 [[data-slot=alert]:not(:has(>[data-slot=alert-description]))>&]:self-center [[data-slot=alert]:not(:has(>[data-slot=alert-description]))>&]:pt-0 [[data-slot=alert]:not(:has(>[data-slot=alert-description]))>&]:text-pretty",
        className,
      )}
      {...props}
    />
  );
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 mt-1 grid justify-items-start gap-1 text-body-sm leading-[1.6] text-[color:var(--alerta-texto-apoio,var(--muted-foreground))] [&_p]:leading-[1.6] [&_strong]:font-bold [&_strong]:text-current",
        // Sem AlertTitle (exceção: nota de apoio): a descrição é a mensagem principal (cor do texto principal, centralizada na altura do ícone).
        "[[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:row-span-2 [[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:mt-0 [[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:self-center [[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:text-[color:var(--alerta-texto-principal,var(--foreground))] [[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:text-pretty",
        className,
      )}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
export type { TomDoAlerta };
