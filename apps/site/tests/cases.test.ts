// Página de cases: textos aprovados, filtros, exemplos de layout (isMock) e nenhum link quebrado ao publicar.
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { renderizar } from "../src/servidor";
import { PAGINAS_DO_SITE, REACT } from "../src/rotas";
import { Cases } from "../src/paginas/cases/Cases";
import { CASES, FILTROS, MOSTRAR_EXEMPLOS, separarCases, type Case } from "../src/paginas/cases/dados";
import { CASES_REAIS } from "../src/paginas/cases/dados/cases";
import { CASES_DE_EXEMPLO } from "../src/paginas/cases/dados/cases-exemplo";

const html = renderizar("cases");
const TODOS: Case[] = [...CASES_REAIS, ...CASES_DE_EXEMPLO];
const principal = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
const visivel = html.replace(/<!-- -->/g, "").replace(/<\/?span[^>]*>/g, "").replace(/<[^>]+>/g, " ");

describe("Cases: conteúdo", () => {
  it("a abertura vem na ordem: etiqueta, título, apoio, manifesto, provas, competências, filtros, Evup, outros", () => {
    const ordem = ["Cases selecionados", "Complexidade vira", "Eu conecto", "Estes cases não são", "Quase 20 anos", "Decisão antes da entrega", "Competências principais", "Filtrar cases", "Da ausência de Design", "Outros cases"];
    const pos = ordem.map((t) => html.indexOf(t));
    expect(pos.every((p) => p >= 0), String(pos)).toBe(true);
    expect([...pos].sort((a, b) => a - b)).toEqual(pos);
  });
  it("um h1, o título do destaque e 'Outros cases' em h2, os cards em h3", () => {
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toMatch(/<h2[^>]*>Da ausência de Design a uma operação orientada por evidências<\/h2>/);
    expect(html).toMatch(/<h2[^>]*>Outros cases<\/h2>/);
    expect(html.match(/<h3\b/g)).toHaveLength(6);
  });
  it("Evup com todos os textos exatos e o link com o nome do case", () => {
    for (const t of [
      "Cases selecionados", "Complexidade vira direção.",
      "Eu conecto estratégia, experiência e negócio para transformar cenários complexos em decisões claras, produtos relevantes e operações mais inteligentes.",
      "Estes cases não são uma galeria de telas. São registros de como interpretei problemas, mobilizei pessoas, escolhi caminhos e gerei valor.",
      "Quase 20 anos de experiência em design, produto e inovação.", "Decisão antes da entrega, evidência antes da opinião.",
      "Business Design", "UX Research", "Evup", "Healthtech e beautytech", "Diretora de Design e Inovação", "dez. 2023 a dez. 2024",
      "Estágio 3 de maturidade em UX", "Modelo NN/g, alcançado em seis meses", "Research Ops", "Ver case completo",
      "A mesma estrutura, adaptada à natureza de cada projeto.",
    ]) expect(visivel, t).toContain(t);
    expect(html).toContain('href="/cases/evup"');
    expect(html.match(/href="\/cases\/evup"/g)).toHaveLength(1);
  });
  it("nenhum travessão no texto visível", () => {
    expect(visivel).not.toMatch(/[—–]/);
  });
});

describe("Cases: filtros", () => {
  it("Todos, Design Leadership, Product Discovery, Service Design, Inovação e Estratégia, com aria-pressed", () => {
    expect(FILTROS).toEqual(["Design Leadership", "Product Discovery", "Service Design", "Inovação", "Estratégia"]);
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(5);
  });
  it("o destaque sai quando não combina com o filtro, e a grade não fica com buraco", () => {
    const e = separarCases(TODOS, "Estratégia");
    expect(e.destaque).toBeNull();
    expect(e.outros.map((c) => c.slug)).toEqual(["exemplo-banco-aurora", "exemplo-casa-lume", "exemplo-nuvem-rural"]);
    expect(separarCases(TODOS, "Design Leadership").destaque?.slug).toBe("evup");
  });
  it("só o Evup: filtro sem case dá lista vazia (a página mostra a mensagem e o botão de voltar a Todos)", () => {
    expect(separarCases(CASES_REAIS, "Estratégia").total).toBe(0);
    const so = renderToString(createElement(Cases, { cases: CASES_REAIS }));
    expect(so).not.toContain("Outros cases");
    expect(so).toContain("Ver case completo");
  });
});

describe("Cases: exemplos de layout", () => {
  it("os seis exemplos têm isMock, 'Exemplo de layout' e nenhum link", () => {
    expect(CASES_DE_EXEMPLO).toHaveLength(6);
    for (const c of CASES_DE_EXEMPLO) {
      expect(c.isMock).toBe(true);
      expect(c.rota).toBeUndefined();
    }
    expect(html.match(/Exemplo de layout/g)).toHaveLength(6);
    expect(principal.match(/<img\b/g)).toHaveLength(1); // só a foto da Dani no hero; nenhum card tem imagem
    expect(principal).toContain('src="/cases/dani-moscatelli.webp"');
    expect(principal.match(/<a\b[^>]*href="\/cases\//g)).toHaveLength(1); // o outro link do main é o "Saiba mais" do hero
  });
  it("tirar os exemplos deixa só o Evup", () => {
    expect(CASES.filter((c) => !c.isMock).map((c) => c.slug)).toEqual(["evup"]);
  });
  it("somem sozinhos quando a página é publicada", () => {
    expect(MOSTRAR_EXEMPLOS).toBe(REACT.cases !== "publicada");
  });
});

describe("Cases: publicar sem link quebrado", () => {
  it("com a página publicada, todo case publicado aponta para uma página que existe no site", () => {
    if (REACT.cases !== "publicada") return;
    const caminhos = new Set(PAGINAS_DO_SITE.map((p) => p.caminho?.replace(/\/$/, "")));
    for (const c of CASES_REAIS) if (c.estado === "publicado") expect(caminhos.has(c.rota.replace(/\/$/, "")), c.rota).toBe(true);
  });
});
