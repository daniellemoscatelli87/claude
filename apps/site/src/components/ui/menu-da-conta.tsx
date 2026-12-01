"use client";

import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { GatilhoDaConta } from "./painel-shell";
import { classeDoBalao, SetaDoBalao } from "./tooltip";
import { cn } from "./utils";

/**
 * MenuDaConta, CabecalhoDaConta, ItemDaConta e SeparadorDaConta (menu do perfil no cabeçalho)
 *
 * O menu que abre do avatar no cabeçalho do painel, no modelo de balão do DS (tipo 6 dos tooltips, "Tooltip do menu da
 * conta"): branco (--popover), borda fina (--border-strong), cantos de 12 px, sombra média e a seta com borda que liga o
 * balão ao avatar. No topo, um cabeçalho em cinza claro (--muted) com o nome (semibold, --foreground) e o e-mail
 * (menor, em --muted-foreground); a seta aponta para o centro do avatar (não para o centro do botão inteiro, que tem
 * também o nome e a seta para baixo); embaixo, a lista das ações da conta com ícone (Configurações, Sair…), sem
 * divisórias, com 8 px de respiro e 40 px de altura por ação (44 px no toque). Mesmo arquivo e mesma API nos dois DS.
 *
 * Nome e e-mail são texto, nunca link: não sublinham, não mudam de cor e não respondem ao toque. No iPhone, o Safari
 * transforma e-mails e outros dados em links sozinho ("data detectors"); o cabeçalho anula esses links (cor herdada,
 * sem sublinhado, sem toque) e a página que usa o menu deve ter
 * <meta name="format-detection" content="telephone=no, email=no, address=no, date=no">.
 * O e-mail longo termina em reticências; o texto inteiro continua na página para o leitor de tela.
 *
 * Foco: depois de tocar ou clicar, o gatilho não fica marcado ao fechar (o foco não volta para ele, e o anel vermelho
 * não aparece). Pelo teclado (Enter ou Espaço para abrir, Esc para fechar), o foco volta ao gatilho com o anel.
 *
 * O "Sair" fica neutro, como as outras ações (não é exclusão). Use ItemDaConta com asChild para um link do roteador.
 * Grupos de ações se separam por espaço (SeparadorDaConta), nunca por linha.
 */

type Interacao = "ponteiro" | "teclado";

export type MenuDaContaProps = Omit<React.ComponentProps<typeof DropdownMenuContent>, "children"> & {
  /** Nome da pessoa (topo do menu e gatilho). */
  nome: string;
  /** E-mail mostrado embaixo do nome, como texto. */
  email?: string;
  /** Outra linha de apoio no lugar do (ou junto com o) e-mail: papel, loja. */
  detalhe?: string;
  /** Foto da pessoa no gatilho; sem foto, as iniciais. */
  foto?: string;
  /** Papel mostrado no gatilho, ao lado do nome (a partir de 640 px). */
  papel?: string;
  /** Nome do gatilho para o leitor de tela (padrão: "Conta de <nome>. Abrir menu da conta"). */
  rotuloDoGatilho?: string;
  /** Classe do gatilho (o GatilhoDaConta do painel). */
  classeDoGatilho?: string;
  /** Um gatilho próprio, no lugar do GatilhoDaConta (precisa aceitar ref e eventos, como um <button>). A seta aponta
   *  para o elemento marcado com data-avatar dentro dele (sem a marca, para o primeiro elemento: o avatar). */
  gatilho?: React.ReactElement;
  /** Abre e fecha controlado de fora, se precisar. */
  aberto?: boolean;
  onAbertoChange?: (aberto: boolean) => void;
  /** As ações: ItemDaConta e SeparadorDaConta. */
  children: React.ReactNode;
};

function MenuDaConta({
  nome, email, detalhe, foto, papel, rotuloDoGatilho, classeDoGatilho, gatilho, aberto, onAbertoChange,
  align = "end", className, children, onCloseAutoFocus, onPointerDown, onPointerDownOutside, onKeyDown, ...props
}: MenuDaContaProps) {
  // Como a pessoa usou o menu por último: com toque/clique, o foco não volta marcado ao gatilho; pelo teclado, volta.
  const ultima = React.useRef<Interacao>("teclado");
  const ponteiro = () => { ultima.current = "ponteiro"; };
  const teclado = () => { ultima.current = "teclado"; };

  return (
    <DropdownMenu open={aberto} onOpenChange={onAbertoChange}>
      <DropdownMenuTrigger asChild onPointerDown={ponteiro} onKeyDown={teclado}>
        {gatilho ?? <GatilhoDaConta nome={nome} papel={papel} foto={foto} rotulo={rotuloDoGatilho} className={classeDoGatilho} />}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        sideOffset={6}
        // O balão do DS: a seta fica fora da caixa, então o menu não corta o que passa da borda (overflow-visible).
        className={cn(classeDoBalao, "min-w-56 max-w-80 overflow-visible p-0", className)}
        {...props}
        data-slot="menu-da-conta"
        onPointerDown={(e) => { ponteiro(); onPointerDown?.(e); }}
        onPointerDownOutside={(e) => { ponteiro(); onPointerDownOutside?.(e); }}
        onKeyDown={(e) => { teclado(); onKeyDown?.(e); }}
        onCloseAutoFocus={(e) => {
          onCloseAutoFocus?.(e);
          if (ultima.current === "ponteiro") e.preventDefault();
        }}
      >
        <CabecalhoDaConta nome={nome} email={email} detalhe={detalhe} />
        <div data-slot="acoes-da-conta" className="grid p-2">{children}</div>
        {/* A seta sai do cabeçalho, no mesmo cinza dele (--muted), com a borda fina do balão, e aponta para o centro do
            avatar (regra dos balões: a seta fica no centro do elemento que ela aponta). */}
        <SetaParaOAvatar />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * A seta do menu da conta, no centro do avatar: o gatilho tem o avatar, o nome e a seta para baixo, então o centro do
 * botão não é o centro do avatar. A posição é medida enquanto o menu está aberto (acompanha o menu se ele se mover).
 */
function SetaParaOAvatar() {
  const seta = React.useRef<HTMLSpanElement>(null);
  React.useLayoutEffect(() => {
    let quadro = 0;
    const posicionar = () => {
      const el = seta.current;
      const menu = el?.closest<HTMLElement>("[data-slot=menu-da-conta]");
      // O gatilho é o elemento que dá nome ao menu (aria-labelledby, do Radix).
      const id = menu?.getAttribute("aria-labelledby");
      const botao = id ? document.getElementById(id) : null;
      if (el && menu && botao) {
        const avatar = botao.querySelector<HTMLElement>("[data-avatar]") ?? (botao.firstElementChild as HTMLElement | null) ?? botao;
        const a = avatar.getBoundingClientRect();
        const m = menu.getBoundingClientRect();
        const embaixo = menu.dataset.side !== "top";
        // Medidas sem a escala da animação de entrada (o menu cresce de 95% a 100%).
        const escala = menu.offsetWidth ? m.width / menu.offsetWidth : 1;
        const x = Math.min(menu.offsetWidth - 16, Math.max(16, (a.left + a.width / 2 - m.left) / (escala || 1)));
        el.style.left = `${x}px`;
        el.style.top = embaixo ? "0px" : "100%";
        el.style.transform = embaixo ? "translate(-50%, calc(-100% + 1px)) rotate(180deg)" : "translate(-50%, -1px)";
        el.dataset.lado = embaixo ? "baixo" : "cima";
      }
      quadro = requestAnimationFrame(posicionar);
    };
    posicionar();
    return () => cancelAnimationFrame(quadro);
  }, []);
  return <SetaDoBalao ref={seta} className="absolute data-[lado=baixo]:[&>span]:bg-muted" style={{ left: "50%", top: 0 }} />;
}

export type CabecalhoDaContaProps = Omit<React.ComponentProps<typeof DropdownMenuLabel>, "children"> & {
  nome: string;
  email?: string;
  detalhe?: string;
};

/** Nome e e-mail no topo do menu, num cabeçalho cinza claro (--muted): texto simples, nunca link (anula também os
 *  links que o Safari do iPhone cria). */
function CabecalhoDaConta({ nome, email, detalhe, className, ...props }: CabecalhoDaContaProps) {
  return (
    <DropdownMenuLabel
      className={cn(
        "min-w-0 rounded-t-md bg-muted px-4 py-3 font-normal",
        // Links criados pelo iPhone (x-apple-data-detectors) ou por outro detector: texto como o resto, sem toque.
        "[&_a]:cursor-default [&_a]:pointer-events-none [&_a]:text-inherit! [&_a]:no-underline!",
        className,
      )}
      {...props}
      data-slot="cabecalho-da-conta"
    >
      <span translate="no" className="block truncate text-body-sm font-semibold text-foreground">{nome}</span>
      {email && <span translate="no" className="block truncate text-label text-muted-foreground">{email}</span>}
      {detalhe && <span className="block truncate text-label text-muted-foreground">{detalhe}</span>}
    </DropdownMenuLabel>
  );
}

export type ItemDaContaProps = React.ComponentProps<typeof DropdownMenuItem> & {
  /** Ícone da Lucide (16 px, cinza), antes do texto. */
  icone?: React.ReactNode;
};

// Ação da conta: 40 px de altura (44 px no toque e no celular), texto alinhado ao do cabeçalho, destaque cinza claro
// (--accent) no mouse e no teclado e, só pelo teclado, o anel de foco do DS (depois de um toque, nenhum anel).
const classeDoItem =
  "min-h-10 gap-3 rounded-sm px-2 py-2 text-body-sm toque:min-h-11 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset";

/** Uma ação da conta. Com asChild, o ícone entra dentro do link filho (ex.: o link do roteador do produto). */
function ItemDaConta({ icone, asChild, children, className, ...props }: ItemDaContaProps) {
  const comIcone = (filhos: React.ReactNode) => (
    <>
      {icone && <span aria-hidden className="contents">{icone}</span>}
      {filhos}
    </>
  );
  if (asChild && React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return (
      <DropdownMenuItem asChild {...props} className={cn(classeDoItem, className)} data-slot="item-da-conta">
        {React.cloneElement(children, undefined, comIcone(children.props.children))}
      </DropdownMenuItem>
    );
  }
  return <DropdownMenuItem {...props} className={cn(classeDoItem, className)} data-slot="item-da-conta">{comIcone(children)}</DropdownMenuItem>;
}

/** Separa grupos de ações por espaço (8 px), sem linha: o leitor de tela continua ouvindo o separador. */
function SeparadorDaConta({ className, ...props }: React.ComponentProps<typeof DropdownMenuSeparator>) {
  return <DropdownMenuSeparator {...props} className={cn("mx-0 my-1 bg-transparent", className)} />;
}

export { MenuDaConta, CabecalhoDaConta, ItemDaConta, SeparadorDaConta };
