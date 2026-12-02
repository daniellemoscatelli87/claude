// Gaveta de contato das páginas originais (D-078, opção B): a da prévia em React, em HTML puro, contra a gaveta de
// antes, com o Supabase simulado na rede (nada é gravado). Na página inicial, no Projeto Piloto e na Rede de Parceiros,
// a 390 e a 1280 px:
// - envio vazio: a mensagem do DS embaixo de cada um dos 10 campos, o alerta no fim e o foco no primeiro campo;
// - "Outro" abre o campo de descrição (sem título, com o foco nele, obrigatório só então), some com outra opção e
//   guarda o texto; dias em caixas de marcar;
// - envio completo: a MESMA linha em "contatos" que a gaveta de antes grava para as mesmas respostas (duas: uma opção
//   comum e "Outro" com descrição e os dias marcados fora de ordem), os mesmos eventos de medição e o estado final;
// - sem erros no console e sem violações do axe na gaveta aberta (com erros, com "Outro" e no estado final).
// Capturas de cada estado em CAPTURAS.
//
// Uso, na raiz, depois de "npm run build" (e de guardar um dist do main de antes, com a gaveta antiga):
//   node apps/site/tests/navegador/servidor.cjs dist 4320 &
//   node apps/site/tests/navegador/servidor.cjs /caminho/dist-antes 4321 &
//   PORTA=4320 PORTA_ANTES=4321 CAPTURAS=/pasta AXE=/caminho/axe.min.js node apps/site/tests/navegador/gaveta-de-contato.cjs
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const fs = require("fs");
const NOVA = "http://localhost:" + (process.env.PORTA || 4320);
const ANTIGA = "http://localhost:" + (process.env.PORTA_ANTES || 4321);
const S = process.env.CAPTURAS || require("os").tmpdir();
const AXE = process.env.AXE ? fs.readFileSync(process.env.AXE, "utf8") : null;
const PAGINAS = (process.env.PAGINAS || "/,/projeto-piloto/,/rede-parceiros/").split(",");
let falhas = 0;
const ok = (c, m) => { console.log((c ? "PASSOU " : "FALHOU ") + m); if (!c) falhas++; };
const nomeDe = (p) => (p === "/" ? "inicio" : p.replace(/\//g, ""));

const RESPOSTAS = {
  comum: { nome: "Maria Teste", email: "maria@empresa.com.br", telefone: "41999998888", empresa: "Empresa X", cargo: "Gerente de Operações", tipo: "Um Negócio Físico", outro: "", assunto: "Parceria ou colaboração", mensagem: "Quero melhorar o atendimento da loja.", dias: ["Qui", "Seg"], periodo: "Tarde" },
  outro: { nome: "  João da Silva ", email: "joao@coop.org", telefone: "4133334444", empresa: "Cooperativa Y", cargo: "Diretor", tipo: "Outro", outro: " Cooperativa agrícola ", assunto: "Outro", mensagem: "Linha 1\nLinha 2", dias: ["Sex", "Ter", "Seg", "Qua", "Qui"], periodo: "Flexível" },
};

async function abrirPagina(b, url, largura) {
  const ctx = await b.newContext({ viewport: { width: largura, height: largura < 500 ? 844 : 900 }, hasTouch: largura < 500, isMobile: largura < 500 });
  await ctx.addInitScript(() => {
    try { localStorage.setItem("dm-cookies", "recusado"); localStorage.removeItem("dm-contato-rascunho"); } catch {}
    // Guarda os eventos de medição (window.dmEvento, de public/analytics.js)
    let f; window.__eventos = [];
    Object.defineProperty(window, "dmEvento", { configurable: true, set(v) { f = v; }, get() { return (n, x) => { window.__eventos.push(n); return f && f(n, x); }; } });
  });
  const p = await ctx.newPage();
  const erros = [], linhas = [];
  p.on("pageerror", (e) => erros.push(String(e)));
  p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|net::ERR/.test(m.text())) erros.push(m.text()); });
  await p.route(/fonts\.(googleapis|gstatic)\.com|googletagmanager|google-analytics/, (r) => r.abort());
  await p.route(/\/rest\/v1\/contatos$/, async (r) => { linhas.push(JSON.parse(r.request().postData() || "null")); await r.fulfill({ status: 201, body: "" }); });
  await p.goto(url, { waitUntil: "networkidle" });
  return { ctx, p, erros, linhas };
}
async function abrirGaveta(p) {
  if (!(await p.locator("[data-open-contact]").filter({ visible: true }).count())) { await p.locator("#menu-botao").click(); await p.waitForTimeout(450); }
  await p.locator("[data-open-contact]").filter({ visible: true }).first().click();
  await p.waitForTimeout(700);
}
async function axe(p) {
  if (!AXE) return [];
  await p.addScriptTag({ content: AXE });
  return p.evaluate(async () => (await window.axe.run("#contact-drawer", { resultTypes: ["violations"] })).violations.map((v) => v.id));
}
async function preencher(p, e, antiga) {
  const f = p.locator("#contact-form");
  await f.locator("[name=nome]").fill(e.nome);
  await f.locator("[name=email]").fill(e.email);
  await f.locator("[name=telefone]").pressSequentially(e.telefone);
  await f.locator("[name=empresa]").fill(e.empresa);
  await f.locator("[name=cargo]").fill(e.cargo);
  if (antiga && !(await p.locator("#accordion-business-body").isVisible())) await p.locator("#btn-toggle-business").click();
  await f.locator(`input[name=tipo_negocio][value="${e.tipo}"]`).check({ force: true });
  if (e.outro) await f.locator("[name=tipo_negocio_outro]").fill(e.outro);
  await f.locator("[name=assunto]").selectOption({ label: e.assunto });
  await f.locator("[name=mensagem]").fill(e.mensagem);
  for (const d of e.dias) await (antiga ? f.locator(`label:has(input[name=dias][value="${d}"])`) : f.locator(`label[for="contato-dia-${d}"]`)).click();
  await f.locator("[name=periodo]").selectOption({ label: e.periodo });
}
/** Envia as respostas e devolve a linha gravada e os eventos de medição. */
async function enviar(b, base, pagina, largura, e, antiga, captura) {
  const s = await abrirPagina(b, base + pagina, largura);
  await abrirGaveta(s.p);
  await preencher(s.p, e, antiga);
  await s.p.locator("#btn-submit-contact").click();
  await s.p.waitForTimeout(900);
  const eventos = await s.p.evaluate(() => window.__eventos.slice());
  let final = null;
  if (captura) {
    await s.p.screenshot({ path: `${S}/${captura}-5-sucesso.png` });
    final = await s.p.evaluate(() => ({ visivel: !document.getElementById("contact-success").hidden, foco: document.activeElement?.id, form: document.getElementById("contact-form").hidden }));
    final.axe = await axe(s.p);
    // Fechar e abrir de novo: o formulário volta, vazio
    await s.p.locator("#btn-success-close").click();
    await s.p.waitForTimeout(450);
    await abrirGaveta(s.p);
    final.volta = await s.p.evaluate(() => !document.getElementById("contact-form").hidden && document.getElementById("contact-success").hidden && !document.querySelector("#contact-form [name=nome]").value);
  }
  await s.ctx.close();
  return { linha: s.linhas[0] ?? null, n: s.linhas.length, eventos, erros: s.erros, final };
}

(async () => {
  const b = await chromium.launch();
  for (const pagina of PAGINAS) for (const largura of [390, 1280]) {
    const nome = `${nomeDe(pagina)}-${largura}`;
    console.log(`\n== ${nome}`);
    // 1) Comportamento da gaveta nova
    const s = await abrirPagina(b, NOVA + pagina, largura);
    await abrirGaveta(s.p);
    await s.p.screenshot({ path: `${S}/${nome}-1-aberta.png` });
    ok(await s.p.evaluate(() => document.activeElement?.getAttribute("name") === "nome"), "ao abrir, o foco vai para o nome");
    ok(await s.p.evaluate(() => document.querySelectorAll("#contact-drawer .contato-opcao").length === 4 && document.getElementById("contato-negocio-outro-bloco").hidden), "4 opções de tipo de negócio, sem o campo do \"Outro\"");
    await s.p.locator("#btn-submit-contact").click();
    await s.p.waitForTimeout(500);
    const vazio = await s.p.evaluate(() => ({
      mensagens: [...document.querySelectorAll("#contact-drawer .contato-erro:not([hidden])")].map((x) => x.textContent.replace("!", "").trim()),
      alerta: [...(document.querySelector("#contact-error:not([hidden])")?.querySelectorAll("p") ?? [])].map((x) => x.textContent.trim()).join(" | "),
      foco: document.activeElement?.id,
    }));
    ok(vazio.mensagens.length === 10, "envio vazio: 10 mensagens de erro (" + vazio.mensagens.join(" | ") + ")");
    ok(vazio.alerta === "Não foi possível enviar | Preencha os campos obrigatórios (*) e confira o e-mail e o telefone.", "envio vazio: o alerta do fim, com título e descrição");
    ok(vazio.foco === "contato-nome", "envio vazio: o foco no primeiro campo com erro");
    ok(s.linhas.length === 0, "envio vazio: nada é gravado");
    await s.p.locator("#contact-drawer .contato-corpo").evaluate((c) => { c.scrollTop = 0; });
    await s.p.waitForTimeout(200);
    await s.p.screenshot({ path: `${S}/${nome}-2-erros.png` });
    await s.p.locator("#contact-drawer .contato-corpo").evaluate((c) => { c.scrollTop = c.scrollHeight; });
    await s.p.waitForTimeout(200);
    await s.p.screenshot({ path: `${S}/${nome}-2-erros-alerta.png` });
    const axeErros = await axe(s.p);
    ok(axeErros.length === 0, "axe com os erros: " + (axeErros.join(", ") || "sem violações"));
    await s.p.locator('label[for="contato-negocio-4"]').click();
    await s.p.waitForTimeout(400);
    const outro = await s.p.evaluate(() => ({ visivel: !document.getElementById("contato-negocio-outro-bloco").hidden, foco: document.activeElement?.id, obrigatorio: document.getElementById("contato-negocio-outro").required, rotulo: document.getElementById("contato-negocio-outro").getAttribute("aria-label") }));
    ok(outro.visivel && outro.foco === "contato-negocio-outro" && outro.obrigatorio && outro.rotulo === "Descreva o seu tipo de negócio", "\"Outro\" abre o campo, com o foco nele e obrigatório");
    await s.p.locator("#contato-negocio-outro").fill("Texto guardado");
    await s.p.locator("#contato-negocio-bloco").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await s.p.waitForTimeout(250);
    await s.p.screenshot({ path: `${S}/${nome}-3-outro.png` });
    const axeOutro = await axe(s.p);
    ok(axeOutro.length === 0, "axe com \"Outro\": " + (axeOutro.join(", ") || "sem violações"));
    await s.p.locator('label[for="contato-negocio-1"]').click();
    await s.p.waitForTimeout(200);
    ok(await s.p.evaluate(() => document.getElementById("contato-negocio-outro-bloco").hidden && !document.getElementById("contato-negocio-outro").required), "outra opção esconde o campo (e ele deixa de ser obrigatório)");
    await s.p.locator('label[for="contato-negocio-4"]').click();
    await s.p.waitForTimeout(200);
    ok((await s.p.locator("#contato-negocio-outro").inputValue()) === "Texto guardado", "de volta ao \"Outro\", o texto continua lá");
    await s.p.locator('label[for="contato-dia-Ter"]').click();
    await s.p.locator('label[for="contato-dia-Qui"]').click();
    await s.p.locator("#contato-dias").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await s.p.waitForTimeout(250);
    const dias = await s.p.evaluate(() => ({ marcados: [...document.querySelectorAll("input[name=dias]:checked")].map((x) => x.value), erro: !document.getElementById("contato-dias-erro").hidden }));
    ok(JSON.stringify(dias.marcados) === '["Ter","Qui"]' && !dias.erro, "dias: Ter e Qui marcados e o erro some");
    await s.p.screenshot({ path: `${S}/${nome}-4-dias.png` });
    ok(s.erros.length === 0, "sem erros no console " + s.erros.join(" | "));
    await s.ctx.close();
    // 2) Mesma linha gravada que a gaveta de antes, para as mesmas respostas
    for (const [k, e] of Object.entries(RESPOSTAS)) {
      const antes = await enviar(b, ANTIGA, pagina, largura, e, true);
      const depois = await enviar(b, NOVA, pagina, largura, e, false, k === "comum" ? nome : null);
      ok(!!depois.linha && depois.n === 1 && JSON.stringify(depois.linha) === JSON.stringify(antes.linha), `envio "${k}": a mesma linha em contatos ${JSON.stringify(depois.linha)}`);
      ok(JSON.stringify(depois.eventos) === JSON.stringify(antes.eventos), `envio "${k}": os mesmos eventos (${depois.eventos.join(", ")})`);
      ok(depois.erros.length === 0, `envio "${k}": sem erros no console`);
      if (depois.final) {
        ok(depois.final.visivel && depois.final.form && depois.final.foco === "contact-success-title", "estado final: \"Mensagem enviada com sucesso!\" com o foco no título");
        ok(depois.final.axe.length === 0, "axe no estado final: " + (depois.final.axe.join(", ") || "sem violações"));
        ok(depois.final.volta, "fechar e abrir de novo: o formulário volta, vazio");
      }
    }
  }
  await b.close();
  console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTudo passou.");
  process.exit(falhas ? 1 : 0);
})();
