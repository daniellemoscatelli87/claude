// Login -> Início da área restrita em React (/admin/app/), com o Supabase simulado na rede (as páginas usam o cliente
// real, que conversa com respostas falsas, com dados fictícios). Confere a Início publicada em /admin/ e outra página da área aberta na mesma sessão (desde a D-056 não há páginas de HTML), que reaproveitam
// a mesma sessão. 1280 e 390 px: sem erros no console, sem rolagem horizontal e axe sem violações WCAG A/AA na Início.
//
// Uso, na raiz do repositório, depois de "npm run build":
//   node apps/area-restrita/tests/navegador/servidor.cjs dist 4310 &
//   PORTA=4310 CAPTURAS=/pasta/das/capturas AXE=/caminho/axe.min.js node apps/area-restrita/tests/navegador/inicio.cjs
// Precisa do Playwright instalado (require("playwright")); o axe-core é opcional (variável AXE).
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const fs = require("fs");
const path = require("path");
const S = process.env.CAPTURAS || require("os").tmpdir();
const BASE = "http://localhost:" + (process.env.PORTA || 4310);
const UMD = fs.readFileSync(path.join(__dirname, "../../node_modules/@supabase/supabase-js/dist/umd/supabase.js"), "utf8");
const AXE = process.env.AXE ? fs.readFileSync(process.env.AXE, "utf8") : null;
let falhas = 0;
// Endereço esperado de um link da área na prévia (/admin/app): a página que já é React navega por dentro.
const ROTAS = JSON.parse(fs.readFileSync(path.join(__dirname, "../../src/rotas.json"), "utf8"));
const naPrevia = (id, resto) => (ROTAS.react[id] ? "/admin/app/" : "/admin/") + resto;
const ok = (c, m) => { console.log((c ? "PASSOU " : "FALHOU ") + m); if (!c) falhas++; };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const agora = Math.floor(Date.now() / 1000);
const usuario = { id: "u1", aud: "authenticated", role: "authenticated", email: "admin@exemplo.com", app_metadata: { role: "admin", provider: "email" }, user_metadata: {}, created_at: "2026-01-01T00:00:00Z" };
const token = [b64({ alg: "ES256", typ: "JWT", kid: "k" }), b64({ sub: "u1", aud: "authenticated", role: "authenticated", exp: agora + 3600, iat: agora, email: usuario.email, app_metadata: usuario.app_metadata, user_metadata: {}, iss: "https://lipfvnerohkaajegqvwr.supabase.co/auth/v1" }), "assinatura"].join(".");
const sessao = { access_token: token, token_type: "bearer", expires_in: 3600, expires_at: agora + 3600, refresh_token: "r1", user: usuario };

const h = (d) => new Date(Date.now() - d * 36e5).toISOString();
const DADOS = {
  contatos: [
    { id: "c1", created_at: h(2), nome: "Ana Ribeiro", empresa: "Clínica Bem Viver", cargo: "Diretora de operações", assunto: "Projeto de experiência do paciente", visualizado_em: null, respondido_em: null, reuniao_em: null },
    { id: "c2", created_at: h(30), nome: "Bruno Lima", empresa: "Varejo Sul", cargo: "Gerente", assunto: "Pesquisa com clientes", visualizado_em: h(29), respondido_em: h(28), reuniao_em: null },
    { id: "c3", created_at: h(80), nome: "Carla Mendes", empresa: null, cargo: "Coordenadora", assunto: "Workshop de jornada", visualizado_em: h(79), respondido_em: h(78), reuniao_em: h(-48) },
    { id: "c4", created_at: h(100), nome: "Davi Rocha", empresa: "Rede Saúde Mais", cargo: "Gerente de qualidade", assunto: "Diagnóstico da recepção", visualizado_em: h(99), respondido_em: null, reuniao_em: null },
    { id: "c5", created_at: h(130), nome: "Eva Martins", empresa: "Escola Horizonte", cargo: "Diretora", assunto: "Pesquisa com famílias", visualizado_em: h(120), respondido_em: h(110), reuniao_em: null },
    { id: "c6", created_at: h(170), nome: "Fábio Teixeira", empresa: "Loja Central", cargo: null, assunto: "Atendimento no balcão", visualizado_em: null, respondido_em: null, reuniao_em: null },
  ],
  cadastros: [
    { id: "p1", created_at: h(5), nome: "Diego Souza", empresa: "Estúdio DS", principal_especializacao: "Pesquisa com usuários", segmentos: ["Saúde.", "Varejo", "Educação"], visualizado_em: null },
    { id: "p2", created_at: h(50), nome: "Elisa Prado", empresa: "", principal_especializacao: "UX writing", segmentos: ["Serviços"], visualizado_em: h(40) },
  ],
  notificacoes_lancamento: [{ id: "l1", created_at: h(3), email: "pessoa@exemplo.com" }, { id: "l2", created_at: h(70), email: "outra.pessoa@exemplo.com" }],
  email_envios: [{ id: "e1", cadastro_id: "p2", assunto: "Boas-vindas à Rede", aberto_em: h(6), clicado_em: null, cadastros: { nome: "Elisa Prado" } }],
  pesquisa_respostas: [{ pesquisa: "moda-curitiba", nome: "Fernanda", situacao: "completa", created_at: h(8), atualizado_em: h(7) }],
  pesquisas: [{ slug: "moda-curitiba", titulo: "Moda em Curitiba" }],
  mensagens_recebidas: [],
};

/**
 * Filtros do PostgREST que o app e as páginas de HTML usam (is, not.is, eq, neq, gt, gte, lt, lte, in, or), aplicados
 * às linhas e à contagem do content-range, com a mesma regra do SQL para nulos (comparar com nulo nunca é verdadeiro,
 * só "is.null"). Assim cada número da tela vem da mesma consulta que no banco de verdade.
 */
function testar(v, expr) {
  let negar = false;
  if (expr.startsWith("not.")) { negar = true; expr = expr.slice(4); }
  const i = expr.indexOf(".");
  const op = expr.slice(0, i), arg = expr.slice(i + 1);
  const nulo = v === null || v === undefined;
  const comparar = (a, b) => { const da = Date.parse(a), db = Date.parse(b); return !isNaN(da) && !isNaN(db) && /\d{4}-\d{2}-\d{2}/.test(String(b)) ? da - db : String(a).localeCompare(String(b)); };
  let r;
  switch (op) {
    case "is": r = arg === "null" ? nulo : arg === "true" ? v === true : arg === "false" ? v === false : false; break;
    case "eq": r = !nulo && String(v) === arg; break;
    case "neq": r = !nulo && String(v) !== arg; break;
    case "gt": r = !nulo && comparar(v, arg) > 0; break;
    case "gte": r = !nulo && comparar(v, arg) >= 0; break;
    case "lt": r = !nulo && comparar(v, arg) < 0; break;
    case "lte": r = !nulo && comparar(v, arg) <= 0; break;
    case "in": r = !nulo && arg.replace(/^\(|\)$/g, "").split(",").map((x) => x.replace(/^"|"$/g, "")).includes(String(v)); break;
    default: throw new Error("Filtro não simulado: " + op);
  }
  return negar ? !r : r;
}
function consultar(linhas, params) {
  let out = linhas;
  for (const [chave, valor] of params) {
    if (["select", "order", "limit", "offset", "columns", "on_conflict"].includes(chave)) continue;
    if (chave === "or") {
      const condicoes = valor.replace(/^\(|\)$/g, "").split(",");
      out = out.filter((l) => condicoes.some((c) => { const [col, ...resto] = c.split("."); return testar(l[col], resto.join(".")); }));
    } else out = out.filter((l) => testar(l[chave], valor));
  }
  const total = out.length;
  const ordem = params.get("order");
  if (ordem) {
    const [col, dir] = ordem.split(",")[0].split(".");
    out = [...out].sort((a, b) => (String(a[col] ?? "") < String(b[col] ?? "") ? -1 : String(a[col] ?? "") > String(b[col] ?? "") ? 1 : 0) * (dir === "desc" ? -1 : 1));
  }
  const inicio = Number(params.get("offset")) || 0;
  if (inicio) out = out.slice(inicio);
  const limite = Number(params.get("limit"));
  if (limite) out = out.slice(0, limite);
  return { linhas: out, total };
}

async function simularSupabase(page) {
  await page.route(/cdn\.jsdelivr\.net\/npm\/@supabase/, (r) => r.fulfill({ contentType: "application/javascript", body: UMD }));
  await page.route(/lipfvnerohkaajegqvwr\.supabase\.co\/auth\/v1\/(token|user|logout)/, (r) =>
    r.fulfill({ contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(/\/user/.test(r.request().url()) ? usuario : sessao) }));
  await page.route(/lipfvnerohkaajegqvwr\.supabase\.co\/rest\/v1\/([a-z_]+)/, (r) => {
    const tabela = /rest\/v1\/([a-z_]+)/.exec(r.request().url())[1];
    const req = r.request();
    const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-expose-headers": "content-range" };
    if (req.method() === "OPTIONS") return r.fulfill({ status: 204, headers: { ...cors, "access-control-allow-methods": "*" } });
    if (req.method() === "POST") return r.fulfill({ status: 201, headers: cors, body: "" });
    const { linhas: d, total } = consultar(DADOS[tabela] || [], new URL(req.url()).searchParams);
    r.fulfill({ status: 200, contentType: "application/json", headers: { ...cors, "content-range": `${d.length ? "0-" + (d.length - 1) : "*"}/${total}` }, body: req.method() === "HEAD" ? "" : JSON.stringify(d) });
  });
}

const semRolagem = (page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
async function axe(page, nome, soAviso = false) {
  if (!AXE) return console.log(`AVISO ${nome}: axe-core não informado (variável AXE); conferência de acessibilidade pulada`);
  await page.addScriptTag({ content: AXE });
  const r = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] })).violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(" ")}`));
  if (soAviso) return console.log(`AVISO ${nome}: axe ${r.length ? "encontrou (peças do DS):\n   " + r.join("\n   ") : "sem violações"}`);
  ok(r.length === 0, `${nome}: axe sem violações WCAG A/AA${r.length ? "\n   " + r.join("\n   ") : ""}`);
}

async function rodar(browser, largura) {
  const ctx = await browser.newContext({ viewport: { width: largura, height: largura > 500 ? 900 : 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const erros = [];
  page.on("pageerror", (e) => erros.push("pageerror: " + e.message));
  page.on("console", (m) => m.type() === "error" && erros.push("console: " + m.text()));
  await simularSupabase(page);
  const L = `${largura}`;

  // Login
  await page.goto(BASE + "/admin/app/");
  await page.getByRole("heading", { name: "Entrar" }).waitFor();
  ok(await page.getByText("Área restrita").isVisible(), `${L}: tela Entrar com o selo Área restrita`);
  ok(await semRolagem(page), `${L}: login sem rolagem horizontal`);
  await page.getByRole("button", { name: "Entrar" }).click();
  ok(await page.getByText("Informe o e-mail e a senha.").isVisible(), `${L}: validação sem e-mail e senha`);
  await page.getByLabel("E-mail").fill("admin@exemplo.com");
  await page.locator("#entrar-senha").fill("senha-de-teste");
  await page.getByRole("button", { name: "Mostrar senha" }).click();
  ok(await page.locator("#entrar-senha").getAttribute("type") === "text", `${L}: olho mostra a senha (PasswordInput do DS)`);
  await page.screenshot({ path: `${S}/admin-react-login-${L}.png` });
  await axe(page, `${L} Entrar`, true);
  await page.getByRole("button", { name: "Entrar" }).click();

  // Início
  await page.getByRole("heading", { level: 1, name: /(Bom dia|Boa tarde|Boa noite), Dani!/ }).waitFor();
  await page.locator('[data-kpi="mensagens"]').waitFor();
  await espera(600);
  ok(true, `${L}: login leva à Início com a saudação`);
  ok(await page.locator("[data-kpi]").count() === 4, `${L}: 4 cards de número`);
  const prioridade = page.locator("[data-prioridade]");
  ok((await prioridade.innerText()).includes("Responda as mensagens") && (await prioridade.getAttribute("data-tom")) === "aviso", `${L}: o que pede ação vem primeiro, no tom de atenção (âmbar), dizendo o que fazer`);
  ok(await prioridade.getByRole("link", { name: "Responder mensagens" }).getAttribute("href") === naPrevia("contatos", "contatos/?situacao=pendentes"), `${L}: com pendentes, a ação leva às não respondidas`);
  ok(await page.locator('[data-kpi="mensagens"] a').getAttribute("href") === naPrevia("contatos", "contatos/"), `${L}: o card de mensagens inteiro leva à caixa de entrada`);
  ok((await page.locator('[data-kpi="mensagens"] a').innerText()).trim() === "Mensagens", `${L}: o link do card é o rótulo, sem "Ver ..." repetido`);
  // Números: 4 lado a lado no computador, 2 × 2 no celular; mesma altura; contexto em todos (escondido no celular).
  const kpis = await page.locator("[data-kpi]").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); const apoio = [...e.querySelectorAll("p")].find((p) => /dias|site|aviso/.test(p.textContent)); return { l: Math.round(r.width), a: Math.round(r.height), t: Math.round(r.top), apoio: !!apoio && getComputedStyle(apoio).display !== "none" }; }));
  const linhasDeKpi = new Set(kpis.map((k) => k.t)).size;
  ok(linhasDeKpi === (largura >= 1024 ? 1 : 2) && new Set(kpis.map((k) => k.a)).size === 1 && Math.min(...kpis.map((k) => k.l)) >= 160, `${L}: números ${largura >= 1024 ? "4 lado a lado" : "2 × 2"}, mesma altura, nenhum abaixo de 160 px (${kpis.map((k) => k.l + "×" + k.a).join(", ")})`);
  ok(kpis.every((k) => k.apoio === largura >= 640), `${L}: linha de contexto em todos os números ${largura >= 640 ? "(visível)" : "(escondida no celular)"}`);
  // Estado das mensagens sempre em texto (chip), não só no ícone.
  const chips = await page.locator("section[aria-labelledby=h-contato] [data-slot=chip-de-estado]").allInnerTexts();
  ok(chips.length === 5 && chips.every((c) => /^(Não lida|Lida, sem resposta|Respondida|Reunião marcada)$/.test(c.trim())), `${L}: cada mensagem com o estado em texto (${chips.join(", ")})`);
  // Gráfico: título, barra e legenda embaixo, com ponto, quantidade e percentual.
  const grafico = await page.evaluate(() => { const f = document.querySelector("section[aria-labelledby=h-contato] [data-slot=barra-de-composicao]"); if (!f) return null; const [cap, barra, leg] = [f.querySelector("figcaption"), f.querySelector("[role=img]"), f.querySelector("ul")]; return { ordem: cap.getBoundingClientRect().top < barra.getBoundingClientRect().top && barra.getBoundingClientRect().bottom <= leg.getBoundingClientRect().top, itens: [...leg.querySelectorAll("li")].map((li) => li.textContent) }; });
  ok(!!grafico && grafico.ordem && grafico.itens.every((t) => /\d+\s*\d+%/.test(t)), `${L}: gráfico com título, barra e legenda embaixo com valores (${grafico && grafico.itens.join(" | ")})`);
  // Os números concordam entre si e com as consultas (os filtros do PostgREST são simulados de verdade).
  const contar = (tabela, filtros) => consultar(DADOS[tabela], new URLSearchParams(filtros)).total;
  const seteDias = new Date(Date.now() - 7 * 864e5).toISOString();
  const esperado = {
    novas: contar("contatos", { created_at: "gte." + seteDias }),
    semResposta: contar("contatos", { respondido_em: "is.null" }),
    naoLidas: contar("contatos", { visualizado_em: "is.null" }),
    reunioes: contar("contatos", { reuniao_em: "not.is.null" }),
    candidaturas7d: contar("cadastros", { created_at: "gte." + seteDias }),
    naoVistas: contar("cadastros", { visualizado_em: "is.null" }),
    emails: contar("email_envios", { visualizado_em: "is.null", or: "(aberto_em.not.is.null,clicado_em.not.is.null)" }),
    respostas: contar("pesquisa_respostas", { visualizado_em: "is.null", situacao: "neq.parcial" }),
    aguardando: contar("notificacoes_lancamento", { avisado_em: "is.null" }),
  };
  const numeroDoKpi = async (id) => Number((await page.locator(`[data-kpi="${id}"] p.tabular-nums`).first().innerText()).match(/\d+/)[0]);
  const subtitulo = async (id) => (await page.locator(`section[aria-labelledby=${id}] [data-slot=cabecalho-do-card] p`).first().innerText()).replace(/\s+/g, " ");
  const kpi = { novas: await numeroDoKpi("mensagens"), reunioes: await numeroDoKpi("reunioes"), candidaturas: await numeroDoKpi("parceiros"), lancamento: await numeroDoKpi("lancamento") };
  ok(kpi.novas === esperado.novas && kpi.reunioes === esperado.reunioes && kpi.candidaturas === esperado.candidaturas7d && kpi.lancamento === esperado.aguardando,
    `${L}: números = consultas (mensagens 7 dias ${kpi.novas}/${esperado.novas}, reuniões ${kpi.reunioes}/${esperado.reunioes}, candidaturas 7 dias ${kpi.candidaturas}/${esperado.candidaturas7d}, aguardando ${kpi.lancamento}/${esperado.aguardando})`);
  const subContato = await subtitulo("h-contato");
  ok(subContato.includes(`${esperado.semResposta} sem resposta`) && subContato.includes(`${esperado.naoLidas} não lida`), `${L}: subtítulo de Contato = consultas (${subContato})`);
  const legenda = (await page.locator("section[aria-labelledby=h-contato] [data-slot=barra-de-composicao] li").allInnerTexts()).map((t) => t.replace(/\s+/g, " "));
  const daLegenda = (nome) => Number((legenda.find((t) => t.startsWith(nome + " ")) || "").slice(nome.length).trim().split(" ")[0] || 0);
  ok(daLegenda("Não lida") === esperado.naoLidas && daLegenda("Não lida") + daLegenda("Lida, sem resposta") === esperado.semResposta && daLegenda("Reunião marcada") === esperado.reunioes,
    `${L}: gráfico concorda com o subtítulo e o card de reuniões (${legenda.join(" | ")})`);
  const subParceiros = await subtitulo("h-parceiros");
  ok(subParceiros.includes(`${esperado.naoVistas} não vista`) && subParceiros.includes(`${esperado.emails} e-mail`), `${L}: subtítulo de Parceiros explica o contador do menu (${subParceiros})`);
  if (largura >= 1024) {
    const contadores = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('nav[aria-label="Páginas da área restrita"] [data-slot=contador-do-painel]')].map((c) => [c.closest("a,button").textContent.replace(/\d.*$/s, "").trim(), Number(c.firstChild.textContent)])));
    ok(contadores.Contato === esperado.naoLidas && contadores.Parceiros === esperado.naoVistas + esperado.emails && contadores.Projetos === esperado.respostas,
      `${L}: contadores do menu = consultas (${JSON.stringify(contadores)}; esperado Contato ${esperado.naoLidas}, Parceiros ${esperado.naoVistas}+${esperado.emails}, Projetos ${esperado.respostas})`);
  }

  // Alinhamento no celular (dona do produto, 27/11/2026): no alerta, descrição, botão e link na mesma borda esquerda
  // (o link na mesma linha do botão, centralizado com ele, ou embaixo, na mesma borda); nas linhas, a tag no x do nome.
  if (largura < 640) {
    const al = await page.evaluate(() => {
      const a = document.querySelector("[data-prioridade]");
      const r = (s) => a.querySelector(s).getBoundingClientRect();
      const ic = r("[data-slot=alerta-com-acao-icone]"), ti = r("[data-slot=alerta-com-acao-titulo]"), de = r("[data-slot=alerta-com-acao-descricao]"), bo = r("[data-slot=botao-do-alerta]"), li = r("[data-slot=link-do-alerta]");
      const mesmaLinha = Math.abs((bo.top + bo.height / 2) - (li.top + li.height / 2)) < 1;
      return { icone: Math.round(ic.left), descricao: Math.round(de.left), botao: Math.round(bo.left), link: Math.round(li.left), mesmaLinha, tituloCentrado: Math.abs((ic.top + ic.height / 2) - (ti.top + ti.height / 2)) < 2 };
    });
    ok(al.descricao === al.icone && al.botao === al.icone && (al.mesmaLinha || al.link === al.icone) && al.tituloCentrado,
      `${L}: alerta com uma borda esquerda só (${JSON.stringify(al)})`);
    const linhas = await page.evaluate(() => [...document.querySelectorAll("section[aria-labelledby=h-contato] [data-slot=linha-de-lista], section[aria-labelledby=h-parceiros] [data-slot=linha-de-lista]")].map((l) => {
      const t = l.querySelector("[data-slot=linha-de-lista-conteudo]").getBoundingClientRect(), c = l.querySelector("[data-slot=chip-de-estado]").getBoundingClientRect();
      const data = [...l.querySelector("[data-slot=linha-de-lista-fim]").querySelectorAll("span")].pop().getBoundingClientRect();
      return { nome: Math.round(t.left), tag: Math.round(c.left), vao: Math.round(data.left - c.right), centro: Math.abs((c.top + c.height / 2) - (data.top + data.height / 2)) < 1.5 };
    }));
    ok(linhas.every((x) => x.tag === x.nome && x.vao === 8 && x.centro), `${L}: tag no x do nome, data a 8 px, centralizadas (${JSON.stringify(linhas.slice(0, 2))} …)`);
  }

  // O número do sino é a soma dos contadores do menu (mesmo número, mesmo sentido).
  const somaDoMenu = await page.evaluate(() => { const nav = document.querySelector('nav[aria-label="Páginas da área restrita"]'); return nav ? [...nav.querySelectorAll("[data-slot=contador-do-painel]")].reduce((s, c) => s + Number(c.firstChild.textContent), 0) : null; });
  const doSino = Number(await page.locator('[data-slot="notificacoes"] [data-slot="contador-do-painel"]').innerText());
  if (largura >= 1024) ok(somaDoMenu === doSino, `${L}: sino (${doSino}) = soma dos contadores do menu (${somaDoMenu})`);
  // Menu branco da altura da página toda (não termina no meio da página).
  if (largura >= 1024) {
    const menu = await page.evaluate(() => { const a = document.querySelector('[data-slot="menu-lateral"]').getBoundingClientRect(); return { fim: Math.round(a.bottom + scrollY), pagina: document.documentElement.scrollHeight }; });
    ok(menu.fim >= menu.pagina - 1, `${L}: menu lateral até o fim da página (${menu.fim} de ${menu.pagina} px)`);
  }
  // Contador do sino: redondo, vermelho (--primary), número branco, no canto do ícone.
  const sino = await page.evaluate(() => {
    const b = document.querySelector('[data-slot="notificacoes"]');
    const c = b.querySelector('[data-slot="contador-do-painel"]');
    const i = b.querySelector("svg").getBoundingClientRect(), r = c.getBoundingClientRect(), cs = getComputedStyle(c);
    return { alto: r.height, largo: r.width, raio: parseFloat(cs.borderRadius), fundo: cs.backgroundColor, cor: cs.color, dx: Math.round(r.left + r.height / 2 - i.right), dy: Math.round(r.top + r.height / 2 - i.top), botao: b.getBoundingClientRect().height };
  });
  ok(sino.alto === 20 && sino.largo >= 20 && sino.raio >= 10 && sino.fundo === "rgb(204, 69, 69)" && sino.cor === "rgb(255, 255, 255)" && Math.abs(sino.dx - 2) <= 1 && Math.abs(sino.dy + 4) <= 1 && sino.botao >= 44, `${L}: contador do sino redondo, vermelho (--primary, 4,66:1), no canto de cima do ícone sem cobrir o sino (DS a064465), botão de 44 px (${JSON.stringify(sino)})`);
  ok(await page.locator('section[aria-labelledby=h-contato] [role=img]').count() === 1, `${L}: barra com a situação das últimas mensagens`);
  ok(await page.locator("section[aria-labelledby=h-contato] [data-slot=linha-de-lista]").count() === 5, `${L}: lista Contato com as 5 mensagens mais recentes (das 6)`);
  ok(await page.locator("section[aria-labelledby=h-parceiros] [data-slot=linha-de-lista]").count() === 2, `${L}: lista Parceiros com 2 candidaturas`);
  ok(await page.locator("section[aria-labelledby=h-lancamento] [data-slot=linha-de-lista]").count() === 2, `${L}: lista Lançamento com 2 cadastros`);
  ok((await page.locator("section[aria-labelledby=h-parceiros]").innerText()).includes("Saúde, Varejo +1"), `${L}: segmentos resumidos como hoje`);
  ok(await page.locator("section[aria-labelledby=h-contato] a[data-slot=linha-de-lista]").first().getAttribute("href") === "/admin/contatos/?id=c1", `${L}: mensagem abre a página de HTML de Contato`);
  ok(await page.evaluate(() => getComputedStyle(document.body).backgroundColor) === "rgb(246, 247, 249)", `${L}: fundo cinza do DS (--background)`);
  ok(await page.evaluate(() => [...document.querySelectorAll('[data-slot="card"]')].every((c) => getComputedStyle(c).boxShadow === "none")), `${L}: cards só com borda, sem sombra parada`);
  ok(await semRolagem(page), `${L}: Início sem rolagem horizontal`);
  ok(await page.evaluate(() => [...document.querySelectorAll('[data-slot="card"]')].every((c) => c.scrollWidth <= c.clientWidth + 1)), `${L}: nenhum card com rolagem horizontal`);
  await page.screenshot({ path: `${S}/admin-react-inicio-${L}.png`, fullPage: true });

  // Menu
  if (largura >= 768) {
    const nav = page.getByRole("navigation", { name: "Páginas da área restrita" });
    ok((await nav.getByRole("link").allInnerTexts()).map((t) => t.trim().split("\n")[0]).slice(0, 4).join("|").startsWith("Início|Contato|Reuniões"), `${L}: menu com os itens de hoje`);
    ok(await nav.getByRole("link", { name: "Início" }).getAttribute("aria-current") === "page", `${L}: Início marcado como página atual`);
    ok(await nav.getByRole("link", { name: /Contato/ }).getAttribute("href") === naPrevia("contatos", "contatos/"), `${L}: Contato abre a página certa (React na prévia quando já existe)`);
    await nav.getByRole("button", { name: /Parceiros/ }).click();
    ok(await nav.getByRole("link", { name: "Comunicados" }).isVisible(), `${L}: grupo Parceiros abre os subitens`);
    await page.getByRole("button", { name: "Recolher menu" }).click();
    await espera(400);
    ok(await page.evaluate(() => localStorage.getItem("dm-admin-menu-recolhido")) === "1", `${L}: menu recolhido e guardado na mesma chave das páginas de HTML`);
    await page.screenshot({ path: `${S}/admin-react-inicio-${L}-recolhido.png` });
    await page.getByRole("button", { name: "Expandir menu" }).click();
    await espera(400);
  } else {
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await page.getByRole("dialog").waitFor();
    await espera(400);
    ok(await page.getByRole("link", { name: /Lançamento/ }).isVisible(), `${L}: menu abre em painel no celular`);
    await page.screenshot({ path: `${S}/admin-react-inicio-${L}-menu.png` });
    await page.keyboard.press("Escape");
    await espera(500);
    ok(!(await page.getByRole("dialog").isVisible().catch(() => false)), `${L}: Esc fecha o menu do celular`);
  }

  // Notificações
  await page.getByRole("button", { name: /^Notificações, \d+ não lidas$/ }).click();
  const painel = page.getByRole("dialog", { name: "Notificações" });
  await painel.waitFor();
  await espera(400);
  ok((await painel.innerText()).includes("Nova mensagem de Ana Ribeiro") && (await painel.innerText()).includes("Fernanda respondeu a pesquisa"), `${L}: notificações com mensagens e respostas de pesquisa`);
  await page.screenshot({ path: `${S}/admin-react-notificacoes-${L}.png` });
  await page.keyboard.press("Escape");
  // O painel sai com animação (300 ms); espera ele sumir, até 2 s, em vez de um tempo fixo.
  await painel.waitFor({ state: "hidden", timeout: 2000 }).catch(() => {});
  ok(!(await painel.isVisible()), `${L}: Esc fecha as notificações`);

  // Perfil
  await page.getByRole("button", { name: "Perfil de Dani Moscatelli" }).click();
  ok(await page.getByRole("menuitem", { name: "Configurações" }).isVisible() && await page.getByRole("menuitem", { name: "Sair" }).isVisible(), `${L}: perfil com Configurações e Sair`);
  // Menu da conta no modelo do tooltip tipo 6 do DS (D-081): seta, cabeçalho cinza claro e links sem divisórias.
  await espera(400);
  const menuConta = await page.evaluate(() => { const m = document.querySelector("[data-slot=menu-da-conta]"); if (!m) return null; const cab = m.querySelector("[data-slot=cabecalho-da-conta]"); return { seta: !!m.querySelector("[data-slot=seta-do-balao]"), cabecalho: getComputedStyle(cab).backgroundColor, separadores: m.querySelectorAll("[role=separator]").length, alturas: [...m.querySelectorAll("[role=menuitem]")].map((i) => Math.round(i.getBoundingClientRect().height)) }; });
  ok(!!menuConta && menuConta.seta && menuConta.cabecalho !== "rgba(0, 0, 0, 0)" && menuConta.separadores === 0 && menuConta.alturas.every((a) => a >= (largura < 640 ? 44 : 40)), `${L}: menu da conta com seta, cabeçalho cinza e links sem divisórias ${JSON.stringify(menuConta)}`);
  await page.screenshot({ path: `${S}/admin-react-menu-da-conta-${L}.png` });
  await page.keyboard.press("Escape");
  await espera(400); // o menu da conta fecha com animação; só depois o resto da página volta a ser lido

  await axe(page, `${L} Início`);
  ok(erros.length === 0, `${L}: sem erros no console${erros.length ? "\n   " + erros.join("\n   ") : ""}`);

  // Início publicada (D-051, lote 1): /admin/ é a Início em React, com a mesma sessão e a base /admin.
  const publicada = await ctx.newPage();
  await simularSupabase(publicada);
  const errosPublicada = [];
  publicada.on("pageerror", (e) => errosPublicada.push(e.message));
  await publicada.goto(BASE + "/admin/");
  await publicada.getByRole("heading", { level: 1, name: /(Bom dia|Boa tarde|Boa noite), Dani!/ }).waitFor({ timeout: 8000 });
  await publicada.locator('[data-kpi="mensagens"]').waitFor();
  ok(await publicada.locator("#tot-novas").count() === 0, `${L}: /admin/ serve a Início em React (não a de HTML), já logada com a mesma sessão`);
  ok(await publicada.locator('[data-kpi="mensagens"] a').getAttribute("href") === "/admin/contatos/", `${L}: em /admin/, o card de mensagens leva a /admin/contatos/`);
  await publicada.evaluate(() => { window.__semRecarga = 1; });
  await publicada.locator('a[aria-label="Dani Moscatelli, ir para o Início"]').click();
  await espera(300);
  ok(await publicada.evaluate(() => window.__semRecarga === 1 && /^\/admin\/?$/.test(location.pathname)), `${L}: em /admin/, o logo volta à Início sem recarregar (navegação interna)`);
  ok(errosPublicada.length === 0, `${L}: Início publicada sem erros${errosPublicada.length ? ": " + errosPublicada.join("; ") : ""}`);

  // Desde a D-056 não há mais páginas de HTML: a mesma sessão abre outra página da área (aba nova) já logada.
  const outra = await ctx.newPage();
  await simularSupabase(outra);
  const errosOutra = [];
  outra.on("pageerror", (e) => errosOutra.push(e.message));
  await outra.goto(BASE + "/admin/pesquisas/");
  await outra.getByRole("heading", { level: 1, name: "Pesquisas" }).waitFor({ timeout: 8000 });
  ok(true, `${L}: outra página da área abre já logada com a mesma sessão`);
  ok(errosOutra.length === 0, `${L}: sem erros na outra página${errosOutra.length ? ": " + errosOutra.join("; ") : ""}`);
  await ctx.close();
}

module.exports = { simularSupabase, BASE, DADOS, consultar };
if (require.main === module) (async () => {
  const browser = await chromium.launch();
  await rodar(browser, 1280);
  await rodar(browser, 390);
  await browser.close();
  console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTUDO PASSOU");
  process.exit(falhas ? 1 : 0);
})();
