// Páginas originais em HTML (raiz do repositório, D-064): as peças que o DS tem em CSS puro (bloco "@ds-css-puro" do
// theme.css) usam as classes .ds-… e o mesmo HTML que as funções do DS montam (uma fonte só do desenho, 28/11/2026).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { htmlDoBotaoWhatsApp } from "@/components/ui/botao-whatsapp";
import { svgDaRedeSocial } from "@/components/ui/link-de-rede-social";
import { BOTAO_WHATSAPP_HTML } from "../../../src/compartilhado/partes";

const raiz = (caminho: string) => readFileSync(new URL(`../../../${caminho}`, import.meta.url), "utf8");
const inicio = raiz("index.html");

describe("Páginas originais: peças do DS em CSS puro", () => {
  it("o botão do WhatsApp é o htmlDoBotaoWhatsApp do DS (mais o atributo que o cadastro embutido usa)", () => {
    const botao = BOTAO_WHATSAPP_HTML.replace(/^<!--[^\n]*-->\n/, "").replace(" data-whatsapp-flutuante", "");
    expect(botao).toBe(htmlDoBotaoWhatsApp());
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
});
