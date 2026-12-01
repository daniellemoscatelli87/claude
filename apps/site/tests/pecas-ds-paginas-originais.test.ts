// Páginas originais em HTML (raiz do repositório, D-064): as peças que o DS tem em CSS puro (bloco "@ds-css-puro" do
// theme.css) usam as classes .ds-… e o mesmo HTML que as funções do DS montam (uma fonte só do desenho, 28/11/2026).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { htmlDoAvisoDoWhatsApp, htmlDoBotaoWhatsApp } from "@/components/ui/botao-whatsapp";
import { svgDaRedeSocial } from "@/components/ui/link-de-rede-social";
import { htmlDaEtiquetaComMarcador, htmlDaEtiquetaDeSecao } from "@/components/ui/etiqueta";
import { htmlDoCampoComBotao } from "@/components/ui/campo-com-botao";
import { htmlDoCardDeFrente } from "@/components/ui/card-frente";
import { htmlDoCardDeConvite } from "@/components/ui/card-de-convite";
import { ASSUNTOS, DIAS, PERIODOS, TIPOS_DE_NEGOCIO } from "@/compartilhado/site/contato";
import { AVISO_WHATSAPP_HTML, BOTAO_WHATSAPP_HTML, GAVETA_HTML } from "../../../src/compartilhado/partes";

const raiz = (caminho: string) => readFileSync(new URL(`../../../${caminho}`, import.meta.url), "utf8");
const inicio = raiz("index.html");

describe("Páginas originais: peças do DS em CSS puro", () => {
  it("o botão do WhatsApp é o htmlDoBotaoWhatsApp do DS (mais o atributo que o cadastro embutido usa)", () => {
    const botao = BOTAO_WHATSAPP_HTML.replace(/^<!--[^\n]*-->\n/, "").replace(" data-whatsapp-flutuante", "");
    expect(botao).toBe(htmlDoBotaoWhatsApp());
  });
  it("o aviso \"Tem um projeto?\" é o htmlDoAvisoDoWhatsApp do DS (balão à esquerda do botão), em todas as páginas em que o botão do WhatsApp aparece (01/12/2026)", () => {
    const aviso = AVISO_WHATSAPP_HTML.replace(/^<!--[^\n]*-->\n/, "");
    expect(aviso).toBe(htmlDoAvisoDoWhatsApp({ titulo: "Tem um projeto?", texto: "Vamos conversar sobre ele." }));
    for (const p of ["index.html", "projeto-piloto/index.html", "rede-parceiros/index.html"]) expect(raiz(p).split("<!-- @aviso-whatsapp -->").length - 1, p).toBe(1);
    // O cadastro sempre esconde o botão do WhatsApp (html.embutido), então não leva o aviso.
    expect(raiz("rede-parceiros/cadastro/index.html")).not.toContain("@aviso-whatsapp");
    expect(raiz("src/compartilhado/partes.ts")).not.toContain("cta-contato-texto");
  });
  it("o aviso some enquanto a página rola e enquanto outro botão flutuante está ao lado do WhatsApp, nas páginas em HTML e na prévia em React (01/12/2026)", () => {
    const menuTs = raiz("src/compartilhado/menu.ts");
    expect(menuTs).toContain("data-aviso-rolando");
    expect(menuTs).toMatch(/AVISO_VOLTA_DEPOIS_DE_PARAR_MS = 600/);
    const menuCss = raiz("src/compartilhado/menu.css");
    for (const regra of ["html[data-aviso-rolando] .ds-aviso-whatsapp", "body:has(.cta-flutuante.visivel) .ds-aviso-whatsapp", "body:has(.botao-subir.visivel) .ds-aviso-whatsapp"]) expect(menuCss, regra).toContain(regra);
    const pecas = raiz("apps/site/src/compartilhado/PecasDoSite.tsx");
    expect(pecas).toContain("data-aviso-rolando");
    const siteCss = raiz("apps/site/src/styles/site.css");
    for (const regra of ["html[data-aviso-rolando] .ds-aviso-whatsapp", 'body:has([data-slot="pilula-de-acao"][data-visivel="sim"]) .ds-aviso-whatsapp', 'body:has([data-slot="botao-subir"][data-visivel="sim"]) .ds-aviso-whatsapp']) expect(siteCss, regra).toContain(regra);
    // Esmaece com os tokens de movimento do DS e, com "menos movimento", na hora.
    for (const css of [menuCss, siteCss]) {
      expect(css).toContain("transition: filter var(--duration-normal) var(--ease-out)");
      expect(css).toMatch(/prefers-reduced-motion: reduce\)[\s\S]*?\.ds-aviso-whatsapp[^{]*\{ transition: none; \}/);
    }
  });
  it("as páginas com o botão usam o do DS, e não o whatsapp.js", () => {
    for (const p of ["index.html", "projeto-piloto/index.html", "rede-parceiros/index.html", "rede-parceiros/cadastro/index.html"]) {
      const html = raiz(p);
      expect(html.split("<!-- @botao-whatsapp -->").length - 1, p).toBe(1);
      expect(html, p).not.toContain("/whatsapp.js");
    }
  });
  it("início: links das redes, pílulas, depoimentos e card do LinkedIn com as classes e os ícones do DS", () => {
    expect(inicio.match(/class="ds-link-rede-social ds-link-rede-social--/g)).toHaveLength(3);
    expect(inicio).toContain(svgDaRedeSocial("linkedin"));
    expect(inicio).toContain(svgDaRedeSocial("instagram"));
    expect(inicio.match(/<li class="ds-pilula-destaque">/g)).toHaveLength(3);
    expect(inicio).not.toMatch(/★|👥/u);
    expect(inicio.match(/<figure class="ds-card-depoimento /g)).toHaveLength(21);
    expect(inicio.match(/class="ds-card-rede-social ds-card-rede-social--linkedin/g)).toHaveLength(1);
    expect(inicio).toContain(svgDaRedeSocial("linkedin", "ds-card-rede-social__marca"));
  });
  it("etiquetas (tipos do DS, 29/11/2026): abertura com marcador, seções e temas com o HTML das funções do DS", () => {
    // Etiqueta com marcador: a abertura do topo de cada página (e "Mais recente", pequena, sobre a foto do artigo)
    expect(inicio).toContain(htmlDaEtiquetaComMarcador({ texto: "Meaningful Experiences" }));
    expect(inicio).toContain(htmlDaEtiquetaComMarcador({ texto: "Mais recente", tamanho: "pequena" }));
    expect(raiz("rede-parceiros/index.html")).toContain(htmlDaEtiquetaComMarcador({ texto: "DM | Partners & Connections" }));
    expect(raiz("pesquisa/moda-curitiba/index.html")).toContain(htmlDaEtiquetaComMarcador({ texto: "Pesquisa" }));
    // Etiqueta de seção: acima do título de cada seção
    const secoes: [string, string[]][] = [
      ["index.html", ["Prova Social & Reconhecimento", "INSIGHTS & ARTIGOS", "Clientes atendidos"]],
      ["projeto-piloto/index.html", ["Programa Projeto Piloto", "Escopo de atuação", "O Projeto", "Guia de participação"]],
      ["rede-parceiros/index.html", ["Sobre a rede", "Quem buscamos", "Match de parceiros", "Ecossistema de Talentos", "Dúvidas frequentes", "Um convite"]],
    ];
    for (const [p, textos] of secoes) for (const texto of textos) expect(raiz(p), `${p}: ${texto}`).toContain(htmlDaEtiquetaDeSecao(texto));
    expect(raiz("rede-parceiros/cadastro/index.html")).toContain('<span class="ds-etiqueta-secao"><span class="ds-etiqueta__texto">${esc(s.n)}</span></span>');
    // Etiqueta de tema: as frentes do Projeto Piloto (18) e as áreas da galeria
    expect(raiz("projeto-piloto/index.html").match(/<li class="ds-etiqueta-tema">/g)).toHaveLength(18);
    expect(raiz("projeto-piloto/index.html").match(/<ul class="ds-grupo-etiquetas-tema" aria-label="Temas">/g)).toHaveLength(6);
    expect(raiz("src/rede-parceiros-inicio.ts")).toContain("el('li', 'ds-etiqueta-tema', a)");
    // Nenhuma etiqueta antiga feita à mão (ponto piscando, pílulas próprias)
    for (const p of ["index.html", "projeto-piloto/index.html", "rede-parceiros/index.html", "pesquisa/moda-curitiba/index.html"]) {
      expect(raiz(p), p).not.toMatch(/class="(rp-selo|rp-carta-selo|pq-selo|convite-selo)"><span aria-hidden="true"><\/span>/);
      expect(raiz(p), p).not.toContain("animate-pulse\"></span>PROGRAMA");
    }
  });
  it("início: \"Notificar lançamento\" é o CampoComBotao do DS em HTML puro (mesma marcação, ids de sempre)", () => {
    // O HTML do DS com os ids da página trocados (o script e a medição usam notify-form, notify-email, notify-btn…)
    const ds = htmlDoCampoComBotao({ id: "x", rotulo: "Seu e-mail corporativo", textoDoBotao: "Notificar lançamento" });
    const classes = (s: string) => [...s.matchAll(/class="([^"]+)"/g)].map((m) => m[1].split(" ").filter((c) => c.startsWith("ds-")).join(" "));
    const trecho = inicio.slice(inicio.indexOf('<div class="ds-campo-com-botao-bloco'), inicio.indexOf('id="notify-msg"') + 80);
    expect(classes(trecho)).toEqual(classes(ds));
    expect(trecho).toContain('data-estado="ocioso"');
    expect(trecho).toMatch(/<div class="ds-campo-com-botao__mensagens" id="notify-msg" aria-live="polite"><\/div>/);
    for (const id of ["notify-form", "notify-email", "notify-btn", "notify-btn-label", "notify-msg"]) expect(trecho).toContain(`id="${id}"`);
    expect(raiz("src/em-breve.css")).not.toContain(".notify-btn");
    expect(inicio).not.toContain("Prometemos");
  });
  it("Projeto Piloto: as 6 frentes são o card com luz do DS (htmlDoCardDeFrente), na grade do DS, sem o card feito à mão (30/11/2026)", () => {
    const pagina = raiz("projeto-piloto/index.html");
    const junto = (s: string) => s.replace(/>\s+</g, "><").trim();
    const cards = [...pagina.matchAll(/<article class="ds-card-frente ds-com-luz" aria-labelledby="(frente-\d)">([\s\S]*?)<\/article>/g)];
    expect(cards).toHaveLength(6);
    for (const [inteiro, id, corpo] of cards) {
      const texto = (re: RegExp) => (re.exec(corpo) ?? [])[1] ?? "";
      const ds = htmlDoCardDeFrente({
        id,
        svgDoIcone: texto(/<span class="ds-card-frente__icone" aria-hidden="true">(<svg[\s\S]*?<\/svg>)<\/span>/),
        titulo: texto(/<h3 class="ds-card-frente__titulo"[^>]*>([^<]*)</),
        subtitulo: texto(/<p class="ds-card-frente__subtitulo">([^<]*)</),
        descricao: texto(/<p class="ds-card-frente__texto">([^<]*)</),
        temas: [...corpo.matchAll(/<li class="ds-etiqueta-tema">([^<]*)</g)].map((m) => m[1]),
      });
      expect(junto(inteiro), id).toBe(junto(ds));
    }
    expect(pagina).toContain('<div class="ds-grade-frentes rv-grupo" role="region" aria-label="Frentes de atuação">');
    expect(pagina).not.toMatch(/card-frente group|frente-luz|frente-barra|frente-num|escopo-carrossel/);
    const css = raiz("src/projeto-piloto.css");
    expect(css).not.toMatch(/\.card-frente|\.frente-luz|\.frente-icone|\.tag-frente|\.escopo-carrossel/);
    expect(raiz("src/projeto-piloto.ts")).toContain("ligarLuzDoCursor(");
  });
  it("Rede de Parceiros e Projeto Piloto: o convite do fim da página é o card de convite do DS (htmlDoCardDeConvite), o mesmo tipo nas duas (30/11/2026; no Projeto Piloto, com ícone e sem assinatura, 01/12/2026)", () => {
    const junto = (s: string) => s.replace(/>\s+</g, "><").trim();
    const doCard = (pagina: string) => {
      const html = raiz(pagina);
      const de = html.search(/<article class="(?:rv )?ds-card-convite"/);
      expect(de, pagina).toBeGreaterThan(-1);
      return html.slice(de, html.indexOf("</article>", de) + "</article>".length);
    };
    const assinatura = { nome: "Dani Moscatelli", descricao: "Experience Design Studio" };
    // Projeto Piloto: o ícone do prédio do card de antes, sem foto e sem assinatura (correção da dona do produto, 01/12/2026)
    const SVG_PREDIO = '<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"></rect><path d="M9 22v-4h6v4"></path><path d="M8 6h.01"></path><path d="M16 6h.01"></path><path d="M12 6h.01"></path><path d="M12 10h.01"></path><path d="M12 14h.01"></path><path d="M16 10h.01"></path><path d="M16 14h.01"></path><path d="M8 10h.01"></path><path d="M8 14h.01"></path></svg>';
    expect(junto(doCard("rede-parceiros/index.html"))).toBe(junto(htmlDoCardDeConvite({
      id: "carta-titulo",
      foto: "/dani-assinatura.webp",
      selo: "Um convite",
      titulo: "Vamos construir juntos?",
      textoHtml: "São mais de 20 anos em Design e Service Design, conectando estratégia, pesquisa e tecnologia. Agora, quero reunir <strong>profissionais com competências complementares</strong> para colaborar em projetos, da pesquisa à implementação.",
      assinatura,
      acao: { rotulo: "Quero ser parceiro", href: "/rede-parceiros/cadastro/", atributos: "onclick=\"window.dmEvento &amp;&amp; window.dmEvento('clique_quero_ser_parceiro')\"" },
    })));
    expect(junto(doCard("projeto-piloto/index.html"))).toBe(junto(htmlDoCardDeConvite({
      id: "convite-titulo",
      classe: "rv",
      svgDoIcone: SVG_PREDIO,
      selo: "Programa Projeto Piloto",
      titulo: "Sua empresa pode ser o **próximo projeto piloto**.",
      textoHtml: "Conte qual experiência você quer melhorar. Se o desafio tiver aderência ao programa, o Studio entra em contato para alinhar escopo, acessos e condições, sem custos de honorários profissionais.",
      acao: { rotulo: "Cadastrar minha empresa", atributos: "data-abrir-cadastro" },
      secundaria: { rotulo: "Tirar dúvidas no Guia", href: "#guia" },
    })));
    // Sem o card feito à mão de antes
    expect(raiz("rede-parceiros/index.html")).not.toContain("rp-carta");
    expect(raiz("src/rede-parceiros-inicio.css")).not.toContain(".rp-carta");
    expect(raiz("projeto-piloto/index.html")).not.toMatch(/convite-(card|visual|cta|link)/);
    expect(doCard("projeto-piloto/index.html")).not.toMatch(/dani-assinatura|ds-card-convite__assinatura/);
    expect(raiz("src/projeto-piloto.css")).not.toMatch(/\.convite-(card|visual|cta|link|titulo)/);
  });
  it("gaveta de contato (D-078, opção B): a da prévia em HTML puro, com a etiqueta do DS, as mesmas opções e os mesmos nomes de campo", () => {
    expect(GAVETA_HTML).toContain(htmlDaEtiquetaComMarcador({ texto: "Contato & Parcerias", tamanho: "pequena" }));
    // Faixas do painel lateral do DS e os data-slot das peças do DS
    for (const c of ["ds-painel-lateral__topo", "ds-painel-lateral__corpo", "ds-painel-lateral__acoes", "ds-painel-lateral__rodape"]) expect(GAVETA_HTML).toContain(c);
    for (const slot of ["campo", "campo-de-email", "grade-de-campos", "radio-group", "opcao-de-radio", "radio-group-circulo", "checkbox-caixa", "mensagem-de-erro", "alert", "botao-de-envio", "estado-final"]) expect(GAVETA_HTML, slot).toContain(`data-slot="${slot}"`);
    // Mesmos textos e valores da prévia (contato.ts): tipo de negócio, assunto, dias e período
    const valores = (nome: string) => [...GAVETA_HTML.matchAll(new RegExp(`name="${nome}" value="([^"]+)"`, "g"))].map((m) => m[1]);
    expect(valores("tipo_negocio")).toEqual(TIPOS_DE_NEGOCIO.map((t) => t.valor));
    expect(valores("dias")).toEqual(DIAS);
    for (const t of TIPOS_DE_NEGOCIO) if ("descricao" in t) expect(GAVETA_HTML).toContain(`>${t.descricao}</span>`);
    const opcoes = (id: string) => { const de = GAVETA_HTML.indexOf(`<select id="${id}"`); return [...GAVETA_HTML.slice(de, GAVETA_HTML.indexOf("</select>", de)).replace(/<!--[\s\S]*?-->/g, "").matchAll(/<option>([^<]+)<\/option>/g)].map((m) => m[1]); };
    expect(opcoes("contato-assunto")).toEqual(ASSUNTOS);
    expect(opcoes("contato-periodo")).toEqual(PERIODOS);
    // "Outro" sem dois pontos; o campo dele sem título visível; dias com a descrição abaixo do rótulo
    expect(GAVETA_HTML).not.toContain("Outro:");
    expect(GAVETA_HTML).toContain('aria-label="Descreva o seu tipo de negócio"');
    expect(GAVETA_HTML).toContain("Melhor dia da semana para falar");
    expect(GAVETA_HTML).toContain("Selecione uma ou mais opções conforme sua disponibilidade.");
    // Os nomes dos campos gravados em "contatos" continuam os mesmos
    for (const n of ["nome", "email", "telefone", "empresa", "cargo", "tipo_negocio_outro", "assunto", "mensagem", "periodo"]) expect(GAVETA_HTML, n).toContain(`name="${n}"`);
    // Sem a gaveta antiga (acordeão "Meu negócio é...", campos .field)
    expect(GAVETA_HTML).not.toMatch(/Meu negócio é|accordion-business|class="field/);
  });
});
