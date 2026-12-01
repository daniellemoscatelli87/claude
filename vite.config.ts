import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { AVISO_WHATSAPP_HTML, BOTAO_WHATSAPP_HTML, cabecalhoHtml, GAVETA_HTML, rodapeHtml, rodapeCompactoHtml } from './src/compartilhado/partes.ts'

// Cores do design system Dani Moscatelli (D-064): as páginas originais em HTML mantêm a estrutura de antes, mas as
// cores vêm do DS. Este módulo lê o theme.css sincronizado (apps/site/src/styles/theme.css, nunca editado aqui) e
// entrega só as variáveis de cor do tema claro (--primary, --muted-foreground, --border, escalas…). Fontes, raios,
// sombras e tamanhos do DS ficam de fora, para não mudar o resto das páginas. Uso: import 'virtual:cores-ds.css'.
const CORES_DS = 'virtual:cores-ds.css'
const NOME_DE_COR = /^--((graphite|crimson)-\d+|background|foreground(-\w+)?|card(-foreground)?|popover(-foreground)?|primary(-[\w-]+)?|surface-tint|secondary(-\w+)?|disabled(-\w+)?|row-hover|muted(-foreground)?|accent(-foreground)?|border(-strong)?|(success|warning|error|info|violet|orange)(-\w+)?|input(-[\w-]+)?|switch-background|ring|destructive(-foreground)?|sobreposicao)$/
export function coresDoTema(css: string): string {
  const inicio = css.indexOf(':root {')
  const fim = css.indexOf('\n}', inicio)
  if (inicio < 0 || fim < 0) throw new Error('theme.css do DS sem o bloco :root')
  const linhas = css.slice(inicio, fim).replace(/\/\*[\s\S]*?\*\//g, '').split(';')
  const cores = linhas
    .map((l) => /(--[\w-]+)\s*:\s*([^;]+)$/.exec(l.trim()))
    .filter((m): m is RegExpExecArray => !!m && NOME_DE_COR.test(m[1]))
    .map((m) => `  ${m[1]}: ${m[2].trim()};`)
  if (!cores.some((l) => l.startsWith('  --primary:'))) throw new Error('theme.css do DS sem --primary')
  return `/* Cores do DS Dani Moscatelli (gerado de apps/site/src/styles/theme.css) */\n:root {\n${cores.join('\n')}\n}\n`
}
function coresDoDS(): Plugin {
  const arquivo = resolve(import.meta.dirname, 'apps/site/src/styles/theme.css')
  return {
    name: 'cores-ds',
    resolveId: (id) => (id === CORES_DS ? '\0' + CORES_DS : undefined),
    load(id) {
      if (id !== '\0' + CORES_DS) return
      this.addWatchFile(arquivo)
      return coresDoTema(readFileSync(arquivo, 'utf8'))
    },
    // Também como arquivo fixo, para a página de autorizar a galeria (HTML em public/, fora do build do Vite).
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'assets/cores-do-ds.css', source: coresDoTema(readFileSync(arquivo, 'utf8')) })
    },
  }
}

// Peças do DS em CSS puro (28/11/2026): LinkDeRedeSocial, PilulaDeDestaque, CardDeDepoimento, BotaoWhatsApp e
// CardDeRedeSocial. O DS guarda o desenho delas no theme.css, entre os marcadores "@ds-css-puro:inicio" e
// "@ds-css-puro:fim"; as páginas originais usam as mesmas classes (.ds-…). Este módulo entrega esse bloco sem mudar
// nada nele, mais os tokens que ele usa (espaços, raio, fonte, pesos, sombra, movimento, tamanhos de texto) lidos do
// mesmo theme.css. Esses tokens ficam presos às peças (elementos com classe ds-…), e não no :root, para não mudar o
// resto das páginas (o Tailwind das páginas tem --ease-out e --shadow-md próprios). As cores já vêm de cores-ds.
// Uso: import 'virtual:pecas-ds.css'.
const PECAS_DS = 'virtual:pecas-ds.css'
// Peças do DS: elementos com classe ds-… e, desde 30/11/2026, a dica em HTML puro ([data-ds-dica], padrão de tooltips).
const SO_PECAS_DS = ':where([class^="ds-"], [class*=" ds-"], [data-ds-dica])'
// Blocos "@ds-css-puro" do theme.css (desde 30/11/2026 são oito): [início, fim]. O fim é o fechamento do comentário
// que tem o marcador de fim; sem marcador de fim (benefícios, o último bloco do arquivo), vai até o fim do arquivo.
const BLOCOS_CSS_PURO: [string, string | null][] = [
  ['@ds-css-puro:inicio', '@ds-css-puro:fim'], // redes sociais, pílula, depoimento, WhatsApp, etiquetas, CampoComBotao e a dica [data-ds-dica]
  ['@ds-css-puro:cards-acao:inicio', '@ds-css-puro:cards-acao:fim'], // ação nos cards e card de publicação
  ['@ds-css-puro:navegacao-landing — início', '@ds-css-puro:navegacao-landing — fim'], // aba "Saiba mais", curva, parallax…
  ['@ds-css-puro:card-com-luz:inicio', '@ds-css-puro:card-com-luz:fim'], // card com luz (frentes do Projeto Piloto) e a luz que segue o cursor (30/11/2026)
  ['@ds-css-puro:lista-de-pilares:inicio', '@ds-css-puro:lista-de-pilares:fim'], // passos com a luz (ListaDePilares, 30/11/2026)
  ['@ds-css-puro:card-convite:inicio', '@ds-css-puro:card-convite:fim'], // card de convite (CardDeConvite: Rede de Parceiros e Projeto Piloto, 30/11/2026)
  ['@ds-css-puro:painel-lateral:inicio', '@ds-css-puro:painel-lateral:fim'], // faixas do painel lateral: cabeçalho e barra de ação em degradê (gaveta de contato, 30/11/2026)
  ['@ds-css-puro:beneficios-dos-dois-lados', null], // benefícios dos dois lados
]
function blocoCssPuro(css: string, inicio: string, fim: string | null): string {
  const marca = css.indexOf(inicio)
  if (marca < 0) throw new Error(`theme.css do DS sem o bloco ${inicio}`)
  const de = css.lastIndexOf('/*', marca)
  if (fim === null) return css.slice(de).trimEnd()
  const fimMarca = css.indexOf(fim, marca)
  if (fimMarca < 0) throw new Error(`theme.css do DS sem o fim do bloco ${inicio}`)
  return css.slice(de, css.indexOf('*/', fimMarca) + 2)
}
export function pecasDoTema(css: string): string {
  const bloco = BLOCOS_CSS_PURO.map(([i, f]) => blocoCssPuro(css, i, f)).join('\n\n')
  // Definições do tema claro: blocos :root e @theme (não o @theme inline, que só aponta para as variáveis).
  const definicoes = new Map<string, string>()
  for (const m of css.matchAll(/(?:^|\n)(:root|@theme)\s*\{([\s\S]*?)\n\}/g)) {
    for (const d of m[2].replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      if (!definicoes.has(d[1])) definicoes.set(d[1], d[2].trim())
    }
  }
  const noBloco = new Set([...bloco.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))
  const usados = (texto: string) => [...texto.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1])
  const tokens = new Map<string, string>()
  const pendentes = usados(bloco)
  while (pendentes.length) {
    const nome = pendentes.shift()!
    if (tokens.has(nome) || noBloco.has(nome) || NOME_DE_COR.test(nome)) continue
    const valor = definicoes.get(nome)
    if (valor === undefined) continue // --text-* sem definição: o bloco já traz o valor de reserva
    tokens.set(nome, valor)
    pendentes.push(...usados(valor))
  }
  if (!tokens.has('--space-4') || !tokens.has('--radius')) throw new Error('theme.css do DS sem os tokens de espaço ou raio')
  const linhas = [...tokens].map(([n, v]) => `  ${n}: ${v};`).join('\n')
  // Fundo escuro (29/11/2026, etiquetas): numa área marcada com a classe "dark" (por exemplo a seção escura "Escopo de
  // atuação" do Projeto Piloto), as peças usam os valores do tema escuro do DS, como no site do DS. Só os tokens que o
  // bloco usa (cores incluídas) e que o tema escuro redefine, e só nas peças (elementos com classe ds-…) dentro dessa
  // área ou com a própria classe: o resto da página não muda. As páginas não usam variantes dark: do Tailwind.
  const escuro = /(?:^|\n)\.dark\s*\{([\s\S]*?)\n\}/.exec(css)
  const definicoesEscuras = new Map<string, string>()
  for (const d of (escuro?.[1] ?? '').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) definicoesEscuras.set(d[1], d[2].trim())
  const todosUsados = new Set<string>()
  const fila = usados(bloco)
  while (fila.length) {
    const nome = fila.shift()!
    if (todosUsados.has(nome) || noBloco.has(nome)) continue
    todosUsados.add(nome)
    fila.push(...usados(definicoesEscuras.get(nome) ?? definicoes.get(nome) ?? ''))
  }
  const linhasEscuras = [...todosUsados].filter((n) => definicoesEscuras.has(n)).map((n) => `  ${n}: ${definicoesEscuras.get(n)};`).join('\n')
  const blocoEscuro = linhasEscuras ? `.dark${SO_PECAS_DS}, .dark ${SO_PECAS_DS} {\n${linhasEscuras}\n}\n` : ''
  // O bloco fica em @layer components. Este CSS chega à página antes do CSS dela (que abre as camadas do Tailwind):
  // a ordem das camadas é declarada aqui, igual à do Tailwind, para o reset (base) não passar por cima das peças.
  return `/* Peças do DS Dani Moscatelli em CSS puro (gerado de apps/site/src/styles/theme.css) */\n@layer properties, theme, base, components, utilities;\n${SO_PECAS_DS} {\n${linhas}\n}\n${blocoEscuro}${bloco}\n`
}
function pecasDoDS(): Plugin {
  const arquivo = resolve(import.meta.dirname, 'apps/site/src/styles/theme.css')
  return {
    name: 'pecas-ds',
    resolveId: (id) => (id === PECAS_DS ? '\0' + PECAS_DS : undefined),
    load(id) {
      if (id !== '\0' + PECAS_DS) return
      this.addWatchFile(arquivo)
      return pecasDoTema(readFileSync(arquivo, 'utf8'))
    },
    // Também como arquivo fixo (30/11/2026), para a página de autorizar a galeria (HTML em public/, fora do build do
    // Vite), que usa a dica [data-ds-dica] nos botões só de ícone.
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'assets/pecas-do-ds.css', source: pecasDoTema(readFileSync(arquivo, 'utf8')) })
    },
  }
}

// Insere o cabeçalho, a gaveta de contato, o rodapé, o botão do WhatsApp e (na página inicial) o aviso ao lado dele, compartilhados em cada página (mesmo HTML no site todo).
function partesCompartilhadas(): Plugin {
  return {
    name: 'partes-compartilhadas',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace(/<!-- @cabecalho:(inicio|projeto|parceiros) -->/g, (_, p) => cabecalhoHtml(p))
          .replace('<!-- @gaveta -->', GAVETA_HTML)
          .replace('<!-- @aviso-whatsapp -->', AVISO_WHATSAPP_HTML)
          .replace('<!-- @botao-whatsapp -->', BOTAO_WHATSAPP_HTML)
          .replace('<!-- @rodape:compacto -->', rodapeCompactoHtml())
          .replace(/<!-- @rodape:(claro|escuro) -->/g, (_, v) => rodapeHtml(v))
      },
    },
  }
}

// Páginas originais em HTML (D-064, fora do site em React).
// https://vite.dev/config/
export default defineConfig({
  plugins: [partesCompartilhadas(), coresDoDS(), pecasDoDS(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        projetoPiloto: resolve(import.meta.dirname, 'projeto-piloto/index.html'),
        redeParceiros: resolve(import.meta.dirname, 'rede-parceiros/index.html'),
        redeParceirosCadastro: resolve(import.meta.dirname, 'rede-parceiros/cadastro/index.html'),
        pesquisaModa: resolve(import.meta.dirname, 'pesquisa/moda-curitiba/index.html'),
      },
    },
  },
})
