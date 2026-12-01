"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { CircleIcon } from "lucide-react";

import { cn } from "./utils";

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );
}

/** Opção de rádio: desenho de 20 px; no toque, área clicável de 44 × 44 px em volta, sem mudar o desenho. */
function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "group relative inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none disabled:cursor-not-allowed disabled:opacity-50 toque:-m-3 toque:size-11",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        data-slot="radio-group-circulo"
        className="relative flex aspect-square size-5 shrink-0 items-center justify-center rounded-full border-(length:--input-borda-largura) border-input-borda group-disabled:group-data-[state=unchecked]:border-[var(--border-strong)] shadow-xs transition-[color,box-shadow] dark:bg-input-fundo/30 group-data-[state=checked]:border-primary group-focus-visible:border-ring group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2 group-aria-invalid:border-error"
      >
        <RadioGroupPrimitive.Indicator
          data-slot="radio-group-indicator"
          className="relative flex items-center justify-center"
        >
          <CircleIcon className="fill-primary text-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
        </RadioGroupPrimitive.Indicator>
      </span>
    </RadioGroupPrimitive.Item>
  );
}

/**
 * Opção de rádio com título e descrição (lista de opções simples): o rádio à esquerda, o título em seminegrito na
 * linha do rádio e a descrição embaixo, em cinza; sem borda e sem cartão. O texto é o rótulo, na largura toda: tocar
 * nele também escolhe e leva o foco ao rádio (as setas passam de uma opção para outra); cada linha tem pelo menos
 * 44 px de altura. Use dentro do RadioGroup, com o nome da pergunta
 * visível (Label ou legend) e a Mensagem de erro embaixo da lista. Com erro, passe invalido: o círculo fica na cor do
 * erro. Para 2 a 4 opções grandes que mudam o caminho, use o Cartão de escolha.
 */
function OpcaoDeRadio({
  valor,
  titulo,
  descricao,
  id,
  desabilitado,
  invalido,
  className,
}: {
  valor: string;
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  id?: string;
  desabilitado?: boolean;
  invalido?: boolean;
  className?: string;
}) {
  const gerado = React.useId();
  const idDoItem = id ?? `opcao-${gerado}`;
  const idDaDescricao = descricao ? `${idDoItem}-descricao` : undefined;
  return (
    // A linha não é um <label> inteiro: o rádio do Radix guarda, ao lado do botão, um campo escondido para o formulário,
    // e um clique vindo dele dentro de um <label> voltaria para o rádio sem fim. O <label> fica só no texto.
    <div
      data-slot="opcao-de-radio"
      className={cn(
        "flex items-start gap-3 has-[:disabled]:opacity-50",
        "[&:hover_[data-slot=radio-group-circulo]]:border-[var(--border-strong)] [&:hover_[data-state=checked]_[data-slot=radio-group-circulo]]:border-primary",
        className,
      )}
    >
      <span className="mt-2 flex h-6 shrink-0 items-center">
        <RadioGroupItem id={idDoItem} value={valor} disabled={desabilitado} aria-invalid={invalido || undefined} aria-describedby={idDaDescricao} />
      </span>
      <label
        htmlFor={idDoItem}
        // Como num rádio nativo: tocar no texto também escolhe e leva o foco ao rádio (as setas passam para as outras opções).
        onClick={() => { if (!desabilitado) document.getElementById(idDoItem)?.focus(); }}
        className={cn("min-h-11 min-w-0 flex-1 cursor-pointer py-2", desabilitado && "cursor-not-allowed")}
      >
        <span className="block text-body font-semibold leading-6 text-foreground">{titulo}</span>
        {descricao && <span id={idDaDescricao} className="mt-1 block text-body-sm leading-5 text-muted-foreground">{descricao}</span>}
      </label>
    </div>
  );
}

export { RadioGroup, RadioGroupItem, OpcaoDeRadio };
