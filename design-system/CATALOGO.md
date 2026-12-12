# Catálogo do Dani Moscatelli Design System

> Gerado automaticamente por `scripts/gerar-catalogo.mjs` a cada `pnpm build`. **Não edite à mão**: mude o código e rode o build (ou `node scripts/gerar-catalogo.mjs`). `node scripts/gerar-catalogo.mjs --check` falha se este arquivo estiver desatualizado. Versão para programas: [`catalogo.json`](catalogo.json).

**A regra:** antes de criar ou alterar qualquer elemento visual (inclusive páginas de demonstração e templates), consulte este catálogo e use o componente, template ou padrão que já existe; não recrie à mão. Peça nova nasce em `src/app/components/ui/` pelo processo de `propostas/README.md`.

**Resumo:** 161 arquivos de componentes em `src/app/components/ui/` com 495 componentes exportados · 113 templates e padrões ainda só em demonstração · 48 seções com marcação feita à mão · 178 tokens · 39 páginas e 295 âncoras no site (https://designsystem.danimoscatelli.com.br) · 92 propostas de componente.

Como procurar: use a busca do editor (Ctrl+F) pelo que a tela precisa (por exemplo "plano", "preço", "card", "alerta", "tabela", "chip"). "Onde ver" leva à página do site e à âncora da seção (`página#âncora`); no site, abra a página pelo menu e a seção pelo submenu.

## Sumário

1. [Componentes importáveis](#1-componentes-importáveis)
2. [Padrões ainda só em demonstração (não importáveis)](#2-padrões-ainda-só-em-demonstração-não-importáveis)
3. [Tokens](#3-tokens)
4. [Regras de uso](#4-regras-de-uso)
5. [Propostas de componente](#5-propostas-de-componente)
6. [Páginas e âncoras do site](#6-páginas-e-âncoras-do-site)

## 1. Componentes importáveis

Tudo o que está em `src/app/components/ui/`. Dentro do design system, importe de `../ui/<arquivo>` (ou `@/app/components/ui/<arquivo>`). No produto, use a cópia que chega pela sincronização do design system (`design-system/arquivos.txt` do produto), nunca uma cópia feita à mão.

### abas-ou-acordeao

- **Arquivo:** [src/app/components/ui/abas-ou-acordeao.tsx](src/app/components/ui/abas-ou-acordeao.tsx)
- **Quando usar:** AbasOuAcordeao: as abas em pílula de dentro de um card que, no celular, viram sanfona (Accordion do DS) quando são três ou mais.
- **Componentes:**
  - `AbasOuAcordeao` (props: `itens`, `rotulo`, `valor`, `valorInicial`, `onValueChange`, `modo`, `className`)
- **Onde ver:** Feedback › Abas (`feedback#tabs`) · Rótulos (`badges`, fora das seções)

### accordion

- **Arquivo:** [src/app/components/ui/accordion.tsx](src/app/components/ui/accordion.tsx)
- **Quando usar:** Seções que abrem e fecham pelo título; uma ou várias abertas ao mesmo tempo.
- **Componentes:**
  - `Accordion`
  - `AccordionItem` (props: `className`)
  - `AccordionTrigger` (props: `className`, `children`, `semIcone`)
  - `AccordionContent` (props: `className`, `classeDaRegiao`, `manterNoHtml`, `children`): AccordionContent (a resposta que abre e fecha) - `className` vai para o bloco de dentro (o texto, com o respiro de baixo pb-4): é onde você muda respiro, cor e tamanho do texto.
- **Onde ver:** Overlays › Accordion (`overlays#accordion`) · Templates › Landing page (`templates#template-landing`)

### acoes-do-card

- **Arquivo:** [src/app/components/ui/acoes-do-card.tsx](src/app/components/ui/acoes-do-card.tsx)
- **Quando usar:** AcoesDoCard (a linha da ação do card): Em todo tipo de card, a ação (botão) fica do lado direito ou ocupa a largura toda do card. Com 2 botões num card pequeno, os dois ocupam a largura toda, um embaixo do outro (só no celular). No computador, se houver espaço, um ao lado do outro.
- **Componentes:**
  - `LinkDaAcao` (props: `tom`, `className`)
  - `AcoesDoCard` (props: `info`, `divisor`, `linksNoCelular`, `className`, `children`)
- **Onde ver:** Cards › A ação no card (`cards#card-acao`)

### agenda-do-mes

- **Arquivo:** [src/app/components/ui/agenda-do-mes.tsx](src/app/components/ui/agenda-do-mes.tsx)
- **Quando usar:** AgendaDoMes (calendário do mês com compromissos): O mês inteiro com os compromissos de cada dia e, ao lado (ou embaixo, quando não cabe), a lista do dia escolhido, num card só, separados por um divisor. Serve, por exemplo, às reuniões de uma área administrativa. O Calendar do DS continua sendo o seletor de data de um campo; esta agenda serve para ver o mês e o que acontece em cada dia.
- **Componentes:**
  - `AgendaDoMes` (props: `eventos`, `selecionado`, `dia`, `diaInicial`, `aoSelecionar`, `onDiaChange`, `mes`, `aoMudarMes`, `hoje`, `rotuloDoDia`, `diasSemEventos`, `mostrarLista`, `renderEvento`, `acoesDoDia`, `locale`, `textos`, `className`)
- **Onde ver:** Peças da área administrativa › Agenda do mês (`pecas-admin#admin-agenda`)

### alert

- **Arquivo:** [src/app/components/ui/alert.tsx](src/app/components/ui/alert.tsx)
- **Quando usar:** Alerta (padrão de todos os alertas): Um tamanho só, compacto no computador e no celular, para o alerta nunca ocupar espaço demais na tela. - Fundo e borda na cor do cenário (informação, sucesso, aviso, erro ou neutro): fundo do card com a cor do estado a 7% (9% no aviso) e borda a 22%. Respiro de 12 × 16 px e cantos de 16 px.
- **Componentes:**
  - `LinkDoAcordeao` (props: `estado`, `className`): Link do acordeão: "Saiba mais" com a seta para baixo (fechado) e "Ver menos" com a seta para cima (aberto), no mesmo desenho do LinkDoAlerta: sublinhado, na cor de texto do estado, 32 px de altura e área de toque de 44 px por fora, sem …
  - `CorpoRecolhivel` (props: `estado`, `children`, `className`): Descrição que recolhe: altura e opacidade com os tokens de movimento (sem movimento com "menos movimento").
  - `BotaoFecharDoAlerta` (props: `onClick`, `rotulo`, `className`): Botão Fechar dos alertas: 32 px (44 px no toque, com o centro no mesmo lugar), "x" na cor de texto do estado.
  - `Alert` (props: `className`, `variant`, `tamanho`, `icone`, `tom`, `onFechar`, `rotuloFechar`, `ocultarIconeNoCelular`, `recolhivel`, `rotulosDoAcordeao`, `children`)
  - `AlertTitle` (props: `className`, `children`)
  - `AlertDescription` (props: `className`, `children`)
- **Funções e constantes:** `baseDoIconeDoAlerta`, `useDescricaoRecolhivel`
- **Variantes:** `variant` = `default` · `destructive` · `success` · `info` · `warning` · `error`; `tamanho` = `padrao` · `compacto`
- **Onde ver:** Feedback › Alertas (`feedback#alerts`) · Feedback › Mensagem do alerta (`feedback#titulo-e-descricao`) · Molduras e estados › Alerta por tom (`molduras#molduras-alerta-tom`) · e mais 2 seções (ver `catalogo.json`)

### alert-dialog

- **Arquivo:** [src/app/components/ui/alert-dialog.tsx](src/app/components/ui/alert-dialog.tsx)
- **Quando usar:** Diálogo de confirmação para ações importantes ou destrutivas; exige uma resposta.
- **Componentes:**
  - `AlertDialog`
  - `AlertDialogTrigger`
  - `AlertDialogPortal`
  - `AlertDialogOverlay` (props: `className`)
  - `AlertDialogContent` (props: `className`)
  - `AlertDialogHeader` (props: `className`)
  - `AlertDialogFooter` (props: `className`)
  - `AlertDialogTitle` (props: `className`)
  - `AlertDialogDescription` (props: `className`)
  - `AlertDialogAction` (props: `className`)
  - `AlertDialogCancel` (props: `className`)
- **Onde ver:** Overlays (`overlays`, fora das seções)

### alerta-com-acao

- **Arquivo:** [src/app/components/ui/alerta-com-acao.tsx](src/app/components/ui/alerta-com-acao.tsx)
- **Quando usar:** Alerta com ação: O mesmo desenho do Alert (ui/alert), com ações embaixo do texto: uma ação principal cheia no tom (BotaoDoAlerta) e, se precisar, uma secundária em forma de link (LinkDoAlerta), na cor de texto do tom.
- **Componentes:**
  - `AlertaComAcao` (props: `tom`, `titulo`, `icone`, `acoes`, `onFechar`, `rotuloFechar`, `destaque`, `ocultarIconeNoCelular`, `recolhivel`, `rotulosDoAcordeao`, `itens`, `rotulosDosItens`, `rotuloMaisAcoes`, `className`, `children`)
  - `BotaoDoAlerta` (props: `tom`, `asChild`, `className`): Ação principal do alerta: cheia no tom, com o mesmo fundo da base do ícone (a cor do estado a 18% sobre o card, 30% no aviso). 32 px de altura em todas as telas; no toque, a área de toque tem 44 px, por fora e sem aparecer.
  - `LinkDoAlerta` (props: `asChild`, `className`): Ação secundária do alerta: botão com cara de link, sublinhado, na cor de texto do tom do alerta em volta. Mesma altura do botão principal (32 px); no toque, a área de toque tem 44 px, por fora e sem aparecer.
- **Funções e constantes:** `variaveisDoAlerta`
- **Variantes:** `tom` = `info` · `sucesso` · `aviso` · `erro`
- **Onde ver:** Feedback › Alerta com ação (`feedback#alerta-com-acao`) · Feedback › Alertas (`feedback#alerts`) · Etapas (Stepper) › Área de conteúdo (`stepper#stepper-conteudo`) · e mais 6 seções (ver `catalogo.json`)

### alternador-compacto

- **Arquivo:** [src/app/components/ui/alternador-compacto.tsx](src/app/components/ui/alternador-compacto.tsx)
- **Quando usar:** AlternadorCompacto (o seletor de claro/escuro e de idioma do cabeçalho, disponível para outros usos)
- **Componentes:**
  - `AlternadorCompacto` (props: `options`, `value`, `defaultValue`, `onValueChange`, `rotuloVisivel`, `className`)
- **Onde ver:** Botões › Alternador compacto (`buttons#alternador-compacto`) · Header global › Logo no celular (`header-global#header-logo-celular`)

### aspect-ratio

- **Arquivo:** [src/app/components/ui/aspect-ratio.tsx](src/app/components/ui/aspect-ratio.tsx)
- **Quando usar:** Mantém imagem ou vídeo numa proporção fixa (por exemplo 4:5).
- **Componentes:**
  - `AspectRatio`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### avaliacao

- **Arquivo:** [src/app/components/ui/avaliacao.tsx](src/app/components/ui/avaliacao.tsx)
- **Quando usar:** Avaliação: a nota de uma loja com a estrela e, ao lado, o número de avaliações entre parênteses ("★ 4,6 (128)"). Nota com uma casa decimal e vírgula; número de avaliações no formato pt-BR. Sem nota, mostra "Sem nota" em cinza (nunca um zero). A estrela é decorativa; os leitores de tela ouvem "Nota 4,6 de 5, 128 avaliações" e, com `fonte`, de onde veio a nota ("informada na ficha").
- **Componentes:**
  - `Avaliacao` (props: `nota`, `total`, `fonte`, `tamanho`, `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### avatar

- **Arquivo:** [src/app/components/ui/avatar.tsx](src/app/components/ui/avatar.tsx)
- **Quando usar:** Foto ou iniciais de uma pessoa ou loja.
- **Componentes:**
  - `Avatar` (props: `className`)
  - `AvatarImage` (props: `className`)
  - `AvatarFallback` (props: `className`)
- **Onde ver:** Peças da área administrativa › Caixa de entrada (`pecas-admin#admin-caixa`) · Peças da área administrativa › Conversa (`pecas-admin#admin-conversa`) · Peças da área administrativa › Quadro (`pecas-admin#admin-quadro`)

### avatar-circles

- **Arquivo:** [src/app/components/ui/avatar-circles.tsx](src/app/components/ui/avatar-circles.tsx)
- **Quando usar:** AvatarCircles — portado do Magic UI (magicui.design/docs/components/avatar-circles).
- **Componentes:**
  - `AvatarCircles` (props: `numPeople`, `className`, `avatarUrls`, `moreHref`, `size`, `decorativo`)
- **Onde ver:** Rótulos › Avatar Circles (`badges#avatar-circles`) · Cards › Vidro com conteúdo (`cards#card-glass-conteudo`) · Feedback › Avatares de enfeite (`feedback#avatar-decorativo`) · e mais 1 seções (ver `catalogo.json`)

### aviso-cookies

- **Arquivo:** [src/app/components/ui/aviso-cookies.tsx](src/app/components/ui/aviso-cookies.tsx)
- **Quando usar:** AvisoCookies (aviso de cookies, LGPD): Faixa do site que pede consentimento antes de ligar a medição de acessos. Fica no rodapé da tela, centralizada, com até 720 px; abaixo de 480 px os dois botões dividem a largura. Recusar e Aceitar têm o mesmo peso de leitura (contorno e primária) e 44 px de altura.
- **Componentes:**
  - `AvisoCookies` (props: `texto`, `politica`, `rotuloRecusar`, `rotuloAceitar`, `rotuloRegiao`, `onAceitar`, `onRecusar`, `aberto`, `chave`, `fixo`, `className`)
- **Funções e constantes:** `CHAVE_COOKIES`, `abrirAvisoCookies`, `lerEscolhaCookies`
- **Onde ver:** Padrões do site › Aviso de cookies (`site#site-cookies`)

### aviso-projeto

- **Arquivo:** [src/app/components/ui/aviso-projeto.tsx](src/app/components/ui/aviso-projeto.tsx)
- **Quando usar:** AvisoProjeto (aviso flutuante "Tem um projeto?"): mantido só para quem já importava.
- **Componentes:**
  - `AvisoProjeto` (props: `titulo`, `texto`, `rotuloAcao`, `posicao`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### badge

- **Arquivo:** [src/app/components/ui/badge.tsx](src/app/components/ui/badge.tsx)
- **Quando usar:** Contador: números em abas e listas, neutro (variant=\"secondary\"). Não é etiqueta.
- **Componentes:**
  - `Badge` (props: `className`, `variant`, `asChild`): forwardRef: funciona como filho de um Radix com asChild (TooltipTrigger, PopoverTrigger).
- **Funções e constantes:** `badgeVariants`
- **Variantes:** `variant` = `default` · `secondary` · `destructive` · `outline`
- **Onde ver:** Rótulos › Contadores (Badge) (`badges#badge-contador`) · Rótulos › (`badges#badges`) · Rótulos › Etiqueta com marcador (`badges#etiqueta-com-marcador`) · e mais 7 seções (ver `catalogo.json`)

### barra-de-composicao

- **Arquivo:** [src/app/components/ui/barra-de-composicao.tsx](src/app/components/ui/barra-de-composicao.tsx)
- **Quando usar:** Barra de composição: como um total se divide em poucas partes (2 a 5), numa barra só. Ordem fixa, pela regra dos gráficos do DS: título, a barra e, embaixo, a legenda com os valores fora da barra, cada um com o ponto na cor da parte (nome, quantidade e percentual).
- **Componentes:**
  - `BarraDeComposicao` (props: `titulo`, `partes`, `ocultarZeros`, `formatarQuantidade`)
- **Onde ver:** Templates › Peças do painel (`templates#template-painel-pecas`)

### barra-de-numeros

- **Arquivo:** [src/app/components/ui/barra-de-numeros.tsx](src/app/components/ui/barra-de-numeros.tsx)
- **Quando usar:** BarraDeNumeros (números de destaque de uma seção): Três ou quatro números grandes com o que cada um mede ("15+ anos de experiência", "35 recomendações"), numa faixa de uma seção institucional. Era a "barra de números" da landing de demonstração, que sobrepunha os números no celular. Para indicadores de painel com ícone e variação, use o CardIndicador.
- **Componentes:**
  - `BarraDeNumeros` (props: `itens`, `centralizar`, `className`)
- **Onde ver:** Seções do site › Números e cards de navegação (`secoes-site#secoes-numeros`) · Templates › Landing page (`templates#template-landing`) · Janelas e folhas (`sobreposicoes`, fora das seções)

### beneficios-dos-dois-lados

- **Arquivo:** [src/app/components/ui/beneficios-dos-dois-lados.tsx](src/app/components/ui/beneficios-dos-dois-lados.tsx)
- **Quando usar:** BeneficiosDosDoisLados (o que cada lado ganha, num card só): Mostra os benefícios de uma parceria para os dois lados (por exemplo, "Para sua empresa" e "Para a consultoria"), num card só. Mesmo arquivo nos dois DS (Dani Moscatelli e FindLook).
- **Componentes:**
  - `BeneficiosDosDoisLados` (props: `lados`, `ladoInicial`, `rotulo`, `nivel`, `className`)
- **Onde ver:** Seções do site › Benefícios dos dois lados (`secoes-site#secoes-beneficios`)

### botao-de-acoes

- **Arquivo:** [src/app/components/ui/botao-de-acoes.tsx](src/app/components/ui/botao-de-acoes.tsx)
- **Quando usar:** BotaoDeAcoes (menu "Ações"): Quando o card tem mais ações, elas ficam num botão de ações padronizado: um botão escrito "Ações", com uma seta para baixo, que abre o menu de opções ao toque. No celular, a palavra "Ações" some e o botão vira um botão com 3 pontinhos verticais.
- **Componentes:**
  - `BotaoDeAcoes` (props: `opcoes`, `rotulo`, `contexto`, `soIcone`, `desabilitado`, `alinhar`, `children`, `textos`, `className`)
- **Onde ver:** Cards › A ação no card (`cards#card-acao`) · Cards › Card de publicação (`cards#card-publicacao`)

### botao-de-envio

- **Arquivo:** [src/app/components/ui/botao-de-envio.tsx](src/app/components/ui/botao-de-envio.tsx)
- **Quando usar:** BotaoDeEnvio (botão com os estados de envio): O Button do DS com o retorno de cada envio, sem mudar de tamanho: parado → "Enviando…" (girando) → "Enviado" com check → volta sozinho ao estado parado; ou "Tentar de novo" quando falha. Serve a formulários como "Notificar lançamento" e aos botões "Enviar"/"Salvar" de uma área administrativa, sem pintar os estados à mão.
- **Componentes:**
  - `BotaoDeEnvio` (props: `estado`, `children`, `textos`, `icone`, `voltarApos`, `onVoltar`, `className`, `variant`, `onClick`)
- **Onde ver:** Campos › Botões de envio e exclusão (`campos#campos-botoes`) · Usabilidade › Status do sistema (`usability#ux-feedback`) · Peças da área administrativa › Caixa de entrada (`pecas-admin#admin-caixa`)

### botao-subir

- **Arquivo:** [src/app/components/ui/botao-subir.tsx](src/app/components/ui/botao-subir.tsx)
- **Quando usar:** BotaoSubir (voltar ao topo): Botão redondo de 56 px, de superfície clara com borda, que aparece quando o rodapé entra na tela e leva a pessoa de volta ao topo (páginas longas). Fica ao lado do botão do WhatsApp: 88 px da direita (92 px a partir de 640 px), na mesma linha de base. Entra subindo 16 px e aparecendo; sem animação e com volta instantânea para quem pede menos movimento.
- **Componentes:**
  - `BotaoSubir` (props: `alvo`, `raiz`, `visivel`, `rotulo`, `focoEm`, `aoLadoDoWhatsApp`, `fixo`, `className`)
- **Onde ver:** Padrões do site › Elementos flutuantes (`site#site-flutuantes`) · Navegação de landing page › Surgir ao rolar e voltar ao topo (`navegacao-landing#nav-surgir`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`)

### botao-whatsapp

- **Arquivo:** [src/app/components/ui/botao-whatsapp.tsx](src/app/components/ui/botao-whatsapp.tsx)
- **Quando usar:** BotaoWhatsApp (botão flutuante do WhatsApp): Botão redondo de 56 px no canto inferior direito que abre a conversa no WhatsApp em nova aba, com uma mensagem pronta. Mesmo componente e mesma API nos dois design systems, documentado junto das peças de redes sociais (LinkDeRedeSocial). Só os valores padrão mudam: o número e a mensagem de cada marca.
- **Componentes:**
  - `IconeWhatsApp` (props: `className`): O ícone do WhatsApp (o mesmo do LinkDeRedeSocial).
  - `BotaoWhatsApp` (props: `numero`, `mensagem`, `rotulo`, `titulo`, `fixo`, `className`)
  - `AvisoDoWhatsApp` (props: `titulo`, `texto`, `destino`, `rotuloFechar`, `href`, `numero`, `mensagem`, `icone`, `onAcao`, `onFechar`, `fixo`, `compacto`, `lembrarFechado`, `chaveDaSessao`, `animar`, `className`): Aviso ao lado do botão do WhatsApp. A partir de 640 px: balão branco do padrão de balões (fundo --popover, borda fina --border-strong, cantos --radius, sombra --shadow-md e a seta com a mesma borda), à esquerda do botão, centralizado na …
- **Funções e constantes:** `VERDE_WHATSAPP`, `linkWhatsApp`, `CHAVE_DO_AVISO_DO_WHATSAPP`, `htmlDoBotaoWhatsApp`, `htmlDoAvisoDoWhatsApp`
- **Onde ver:** Seções do site › Botão do WhatsApp (`secoes-site#secoes-botao-whatsapp`) · Padrões do site › Elementos flutuantes (`site#site-flutuantes`)

### breadcrumb

- **Arquivo:** [src/app/components/ui/breadcrumb.tsx](src/app/components/ui/breadcrumb.tsx)
- **Quando usar:** Trilha com as páginas acima da atual, só em páginas abertas a partir de outra (Trilha: nunca repete o título, itens longos do meio cortados, seta e página de cima abaixo de 1280 px).
- **Componentes:**
  - `Breadcrumb`
  - `BreadcrumbList` (props: `className`)
  - `BreadcrumbItem` (props: `className`)
  - `BreadcrumbLink` (props: `asChild`, `className`)
  - `BreadcrumbPage` (props: `className`)
  - `BreadcrumbSeparator` (props: `children`, `className`)
  - `BreadcrumbEllipsis` (props: `className`)
  - `Trilha` (props: `itens`, `modo`, `componenteDeLink`, `rotulo`, `maximo`, `textos`, `className`): Trilha: o caminho até a página, montado com as peças do Breadcrumb. Regras: - aparece só quando a página fica dentro de outra e a pessoa chega a ela a partir dessa outra (um item, um card, um link).
- **Onde ver:** Overlays › Trilha (breadcrumb) (`overlays#breadcrumb`)

### button

- **Arquivo:** [src/app/components/ui/button.tsx](src/app/components/ui/button.tsx)
- **Quando usar:** Padrão único: botão de 40 px, mesma altura do campo de texto. Forma: pílula. Texto no token do botão (14 px, seminegrito; escala tipográfica). No toque (celular ou tela de dedo), todo botão tem 44 px de altura; no computador com mouse, 40 px (sm: 32 px).
- **Componentes:**
  - `Button` (props: `className`, `variant`, `size`, `forma`, `quebra`, `asChild`, `carregando`, `textoCarregando`, `children`, `onClick`): forwardRef: com React 18, sem ele a ref do Radix (asChild em PopoverTrigger, TooltipTrigger, DropdownMenuTrigger…) se perdia no Button e o Popover ficava fora da tela (translate(0, -200%)), por exemplo o seletor de data dentro de uma …
- **Funções e constantes:** `buttonVariants`, `classeDoCarregando`
- **Variantes:** `variant` = `default` · `destructive` · `secondary` · `outline` · `suave` · `exclusao-contorno` · `ghost` · `link`; `size` = `default` · `sm` · `lg` · `icon` · `icon-lg`; `forma` = `pilula` · `quadrado` · `padrao`; `quebra` = `celular` · `nunca` · `sempre`; `camadas` = `sim` · `nao`
- **Onde ver:** Botões › Variantes de botão (`buttons#buttons`) · Desenvolvimento › Consulte o catálogo antes de montar qualquer peça (`develop#dev-catalogo`) · Usabilidade › Hierarquia de ações (`usability#ux-hierarchy`) · e mais 91 seções (ver `catalogo.json`)

### cabecalho-do-site

- **Arquivo:** [src/app/components/ui/cabecalho-do-site.tsx](src/app/components/ui/cabecalho-do-site.tsx)
- **Quando usar:** CabecalhoDoSite (cabeçalho do site + menu do celular): O cabeçalho de todas as páginas de um site, no modelo documentado em Cabeçalhos e menus › Site: logo, links das páginas, um botão de ação ("Contato") e, no celular, o menu em folha inferior. Use-o no topo de cada página; os links são páginas, e a atual fica marcada.
- **Componentes:**
  - `CabecalhoDoSite` (props: `itens`, `atual`, `acao`, `modelo`, `superficie`, `esconderAoRolar`, `inicioHref`, `rotuloInicio`, `logo`, `raiz`, `posicao`, `tela`, `textos`, `className`, `acaoSecundaria`, `transparenteNoTopo`, `iconeAoRolar`, `telaLarga`, `comoLink`, `containerDoMenu`, `busca`, `contato`)
- **Onde ver:** Header global › Cabeçalho do site (`header-global#molduras-cabecalho`) · Navegação de landing page › Menu de âncoras (`navegacao-landing#nav-menu-ancoras`) · Header global › Cabeçalho sem itens (`header-global#cabecalho-sem-itens`) · e mais 4 seções (ver `catalogo.json`)

### cadastro-em-etapas

- **Arquivo:** [src/app/components/ui/cadastro-em-etapas.tsx](src/app/components/ui/cadastro-em-etapas.tsx)
- **Quando usar:** Cadastro em etapas (trazido do FindLook Design System: mesmos nomes e mesma API; só as peças gerais, sem formulários de um produto). Serve a um cadastro de parceiro e a qualquer formulário longo: - MolduraDoCadastro: card com o Stepper do DS no topo (abas, ícones ou barra) ou numa coluna à esquerda (vertical).
- **Componentes:**
  - `MolduraDoCadastro` (props: `etapas`, `atual`, `concluidas`, `comAtencao`, `aguardando`, `desabilitadas`, `onIrPara`, `rotulo`, `variante`, `tituloDaLista`, `aviso`, `dentroDeJanela`, `children`, `className`)
  - `ProgressoDoCadastro` (props: `etapas`, `atual`, `concluidas`, `comAtencao`, `aguardando`, `rotulo`, `className`): Progresso de um cadastro com mais de 5 etapas: o nome da etapa atual, "Etapa X de N" (embaixo do nome no celular e à direita, na mesma linha, a partir de 640 px) e a Barra de progresso do DS, com o trilho cinza claro até começar a ser …
  - `AvisoDeObrigatorios` (props: `children`, `className`): O aviso de campos obrigatórios sozinho, para usar fora da etapa (por exemplo, no cabeçalho de uma janela, dentro de SobreposicaoRecolhivel). Sem texto, mostra o padrão.
  - `EtapaDoCadastro` (props: `titulo`, `explicacao`, `tituloRef`, `obrigatorios`, `erro`, `tituloDoErro`, `resumoDeErros`, `lateral`, `barra`, `onSubmit`, `children`)
  - `BarraDaEtapa` (props: `onVoltar`, `rotuloVoltar`, `rotuloContinuar`, `carregando`, `textoCarregando`, `desativado`, `descricaoDoContinuar`, `children`, `className`)
  - `LateralDaEtapa` (props: `icone`, `titulo`, `paragrafos`, `destaque`, `tom`, `iconeDestaque`, `className`)
  - `ListaDeRevisao` (props: `children`, `valoresAbertos`, `className`): Revisão
  - `BlocoDeRevisao` (props: `valor`, `titulo`, `nomeEtapa`, `resumo`, `onEditar`, `rotuloEditar`, `depois`, `children`)
  - `LinhaDeDado` (props: `rotulo`, `valor`, `vazio`, `className`)
- **Funções e constantes:** `CampoDoCadastro`
- **Onde ver:** Feedback › Progresso (`feedback#progress`) · Peças da área administrativa › Etapas e cadastro (`pecas-admin#admin-etapas`) · Etapas (Stepper) › Voltar e Continuar (`stepper#stepper-controles`) · e mais 5 seções (ver `catalogo.json`)

### caixa-de-consentimento

- **Arquivo:** [src/app/components/ui/caixa-de-consentimento.tsx](src/app/components/ui/caixa-de-consentimento.tsx)
- **Quando usar:** CaixaDeConsentimento (mesma API nos dois DS): Um "sim" de consentimento (receber avisos, aceitar os termos) num card que a pessoa marca inteiro: caixa de marcar QUADRADA (22 px, cantos de 6 px), título e a frase legal, com os links do texto. Uma caixa de marcar nativa dentro de um <label>: tocar em qualquer parte do card marca e desmarca (o card inteiro é o alvo de toque, bem acima de 44 px).
- **Componentes:**
  - `CaixaDeConsentimento` (props: `titulo`, `children`, `paragrafos`, `erro`, `onCheckedChange`, `onChange`, `className`, `id`, `disabled`)
- **Onde ver:** Campos › Caixa de consentimento (`campos#campos-consentimento`)

### caixa-de-entrada

- **Arquivo:** [src/app/components/ui/caixa-de-entrada.tsx](src/app/components/ui/caixa-de-entrada.tsx)
- **Quando usar:** CaixaDeEntrada (lista de mensagens + painel de leitura): Mensagens, contatos ou notificações numa lista à esquerda e a mensagem aberta à direita, como o contato de uma área administrativa (Recebidos/Enviados).
- **Componentes:**
  - `CaixaDeEntrada` (props: `itens`, `aberta`, `abertaInicial`, `onAbrir`, `renderLeitura`, `topo`, `vazio`, `semSelecao`, `rotulo`, `textos`, `className`)
- **Onde ver:** Templates › Caixa de entrada (`templates#template-inbox`) · Peças da área administrativa › Caixa de entrada (`pecas-admin#admin-caixa`)

### calendar

- **Arquivo:** [src/app/components/ui/calendar.tsx](src/app/components/ui/calendar.tsx)
- **Quando usar:** Calendar (seletor de data de um campo; para ver o mês com compromissos, use a AgendaDoMes)
- **Componentes:**
  - `Calendar` (props: `className`, `classNames`, `showOutsideDays`, `components`)
- **Onde ver:** Campos › Seletor de data (Calendar) (`campos#campos-calendario`) · Overlays › Diálogos (`overlays#dialogs`) · Campos › Campo de horário (`campos#campos-horario`)

### campo

- **Arquivo:** [src/app/components/ui/campo.tsx](src/app/components/ui/campo.tsx)
- **Quando usar:** Campo (o campo padrão do formulário): rótulo, controle, ajuda e erro sempre na mesma ordem e com os mesmos vínculos de acessibilidade. Mesma API do Campo do DS FindLook (um campo só nos dois DS) e serve a todos os formulários: contato, cadastro de parceiro, área administrativa, telas de conta.
- **Componentes:**
  - `Campo` (props: `rotulo`, `ajuda`, `erro`, `icone`, `obrigatorio`, `inteiro`, `depois`, `classeDoBloco`, `className`, `id`, `children`, `required`, `opcional`, `acaoDoRotulo`, `textosDaSenha`, `manterAjudaNoErro`, `type`)
  - `MensagemDeErro` (props: `id`, `children`, `className`): Mensagem abaixo (texto de erro de um campo ou grupo), no modelo do campo obrigatório de uma pesquisa (nos dois DS): caixa clara no tom do erro (--error-muted), cantos de 12 px, texto de 14 px seminegrito em --error-text e um círculo cheio …
  - `AnuncioDeErros` (props: `quantidade`, `vez`, `textos`): Aviso para o leitor de tela quando a pessoa toca no botão e há campos a corrigir ("Confira 2 campos marcados em vermelho."). Invisível na tela (as mensagens já estão embaixo de cada campo).
  - `GradeDeCampos` (props: `children`, `className`): Grade dos campos: um por linha; dois por linha só a partir de 31rem (cada campo com 240 px ou mais).
  - `ResumoDeErros` (props: `erros`, `titulo`, `onIrPara`, `className`): Resumo dos erros (use com 2 erros ou mais): Alerta de erro com um link para cada campo.
  - `CampoDeTelefone` (props: `valor`, `onValorChange`, `placeholder`): Telefone com DDD; teclado numérico no celular.
  - `CampoDeCnpj` (props: `valor`, `onValorChange`, `placeholder`): CNPJ com a máscara; teclado numérico no celular. A validação (cnpjValido) fica a cargo do formulário.
- **Funções e constantes:** `irAoPrimeiroErro`, `mascaraTelefone`, `mascaraCnpj`, `cnpjValido`
- **Onde ver:** Campos › Campo e máscaras (`campos#campos-campo`) · Campos › Campo de horário (`campos#campos-horario`) · Campos › Cartões de escolha (`campos#campos-escolha`) · e mais 15 seções (ver `catalogo.json`)

### campo-com-botao

- **Arquivo:** [src/app/components/ui/campo-com-botao.tsx](src/app/components/ui/campo-com-botao.tsx)
- **Quando usar:** CampoComBotao (um campo e um botão numa cápsula branca flutuante): Para uma inscrição por e-mail ("Seu e-mail corporativo" + "Notificar lançamento"), sem montar à mão o campo e o botão. Desenho: a cápsula branca continua; por dentro, o Input e o Button do DS; o botão fica no rosa clarinho, a variante "suave" do Button, com o texto mais escuro (--primary-text: 5,1:1 no DS Dani Moscatelli, 5,2:1 no DS FindLook).
- **Componentes:**
  - `CampoComBotao` (props: `rotulo`, `placeholder`, `textoDoBotao`, `icone`, `variante`, `estado`, `ajuda`, `mensagens`, `erro`, `campoInvalido`, `valor`, `onValorChange`, `valorInicial`, `tipo`, `nome`, `autoComplete`, `idDoCampo`, `validar`, `onEnviar`, `onVoltar`, `voltarApos`, `className`)
- **Funções e constantes:** `htmlDoCampoComBotao`
- **Onde ver:** Campos › Campo com botão (`campos#campo-com-botao`)

### campo-copiavel

- **Arquivo:** [src/app/components/ui/campo-copiavel.tsx](src/app/components/ui/campo-copiavel.tsx)
- **Quando usar:** CampoCopiavel (link ou código para copiar): Um valor só de leitura com o botão Copiar ao lado: o link de uma pesquisa para enviar, um código de convite, uma chave pública.
- **Componentes:**
  - `CampoCopiavel` (props: `valor`, `rotulo`, `mostrarRotulo`, `textos`, `onCopiar`, `className`)
- **Onde ver:** Campos › Busca e copiar (`campos#campos-busca`)

### campo-de-busca

- **Arquivo:** [src/app/components/ui/campo-de-busca.tsx](src/app/components/ui/campo-de-busca.tsx)
- **Quando usar:** CampoDeBusca (buscar numa lista): mesma API nos dois DS (FindLook e Dani Moscatelli). O campo de busca das listas e tabelas (parceiros, pesquisas, contatos): lupa à esquerda, o texto e o botão Limpar (×) quando há texto, que devolve o foco ao campo. Enter não envia formulário; Esc limpa. Para buscar no sistema inteiro, use o CampoDeBuscaGlobal do painel.
- **Componentes:**
  - `CampoDeBusca` (props: `valor`, `onValorChange`, `onBusca`, `atraso`, `rotulo`, `resultados`, `textos`, `rotuloVisivel`, `placeholder`, `className`, `id`)
- **Onde ver:** Campos › Busca e copiar (`campos#campos-busca`)

### campo-de-email

- **Arquivo:** [src/app/components/ui/campo-de-email.tsx](src/app/components/ui/campo-de-email.tsx)
- **Quando usar:** CampoDeEmail (e-mail com sugestão de domínio): O Campo de e-mail com sugestões de domínio: enquanto a pessoa digita "ana@gm", aparecem botões "ana@gmail.com", "ana@…" com os domínios mais comuns no Brasil; um toque completa o e-mail. Serve, por exemplo, a uma gaveta de contato e a um cadastro, sem cópias da sugestão em cada produto.
- **Componentes:**
  - `CampoDeEmail` (props: `valor`, `onValorChange`, `dominios`, `textos`, `onFocus`, `onBlur`, `placeholder`, `className`, `classeDoBloco`, `classeDoCampo`, `inteiro`)
- **Funções e constantes:** `DOMINIOS_COMUNS`, `sugestoesDeEmail`
- **Onde ver:** Campos › Campo e máscaras (`campos#campos-campo`) · Peças da área administrativa › Etapas e cadastro (`pecas-admin#admin-etapas`)

### campo-de-emails

- **Arquivo:** [src/app/components/ui/campo-de-emails.tsx](src/app/components/ui/campo-de-emails.tsx)
- **Quando usar:** CampoDeEmails (vários e-mails em etiquetas): Para (destinatários), Cc e Cco de um e-mail novo, convites para várias pessoas. Enquanto a pessoa digita, aparecem as sugestões de domínio do CampoDeEmail ("ana@gm" → "ana@gmail.com"). Cada e-mail digitado vira uma etiqueta quando a pessoa aperta Enter, vírgula, ponto e vírgula, espaço ou sai do campo; colar uma lista separa os e-mails sozinho.
- **Componentes:**
  - `CampoDeEmails` (props: `id`, `valor`, `onValorChange`, `placeholder`, `maximo`, `desabilitado`, `invalido`, `textos`, `className`)
- **Onde ver:** Campos › Vários e-mails (`campos#campos-emails`)

### campo-de-endereco

- **Arquivo:** [src/app/components/ui/campo-de-endereco.tsx](src/app/components/ui/campo-de-endereco.tsx)
- **Quando usar:** CampoDeEndereco (endereço com sugestões): O campo de endereço que sugere enquanto a pessoa digita, como o "Presencial" do agendamento de reuniões da área restrita (que sugeria endereços do OpenStreetMap e se perdeu na versão em React). Mesmo arquivo e mesma API nos dois DS.
- **Componentes:**
  - `CampoDeEndereco` (props: `valor`, `onValorChange`, `buscar`, `onEscolher`, `atraso`, `minimo`, `textos`, `icone`, `id`, `className`, `placeholder`, `disabled`, `name`, `maxLength`, `autoFocus`)
- **Funções e constantes:** `textoDaSugestao`, `enderecoDoPhoton`, `buscaNoPhoton`
- **Onde ver:** Campos › Endereço com sugestões (CampoDeEndereco) (`campos#campos-endereco`)

### campo-de-horario

- **Arquivo:** [src/app/components/ui/campo-de-horario.tsx](src/app/components/ui/campo-de-horario.tsx)
- **Quando usar:** CampoDeHorario (hora de uma reunião ou de um envio): Escolhe a hora em passos de 15 minutos, com o fuso escrito ("Horário de Brasília"), para marcar uma reunião ou agendar um envio numa área administrativa. Combina com o Calendar (data) ao lado: o par fica lado a lado quando cabe e um embaixo do outro no celular.
- **Componentes:**
  - `CampoDeHorario` (props: `valor`, `onValorChange`, `rotulo`, `passo`, `inicio`, `fim`, `indisponiveis`, `fuso`, `placeholder`, `obrigatorio`, `desabilitado`, `erro`, `id`, `className`)
- **Onde ver:** Campos › Campo de horário (`campos#campos-horario`)

### campo-estado-cidade

- **Arquivo:** [src/app/components/ui/campo-estado-cidade.tsx](src/app/components/ui/campo-estado-cidade.tsx)
- **Quando usar:** CampoEstadoCidade (estado e cidade, em par): Dois Selects do DS lado a lado: primeiro o estado (as 27 UFs), depois a cidade daquele estado. Use no lugar de dois <select> nativos.
- **Componentes:**
  - `CampoEstadoCidade` (props: `uf`, `cidade`, `onChange`, `carregarCidades`, `erro`, `obrigatorio`, `desabilitado`, `textos`, `className`)
- **Funções e constantes:** `ESTADOS_DO_BRASIL`
- **Onde ver:** Campos › Campo e máscaras (`campos#campos-campo`)

### card

- **Arquivo:** [src/app/components/ui/card.tsx](src/app/components/ui/card.tsx)
- **Quando usar:** Card vertical (padrão) ou horizontal. Dentro de uma GradeDeCards que virou lista, o Card fica horizontal sozinho; a prop orientacao fixa a orientação. Horizontal: mídia ou ícone (CardMidia) à esquerda, cabeçalho e conteúdo ocupando o resto da largura e, embaixo, numa linha de largura inteira, o rodapé com o divisor do card (DivisorDoCard) e as ações no canto inferior direito (card com ação: divisor e botão no canto …
- **Componentes:**
  - `Card` (props: `className`, `orientacao`, `children`): forwardRef: o card pode ser o filho de um Radix com asChild (HoverCardTrigger, CollapsibleTrigger).
  - `CardMidia` (props: `className`, `tipo`, `tom`)
  - `CardHeader` (props: `className`)
  - `CardTitle` (props: `className`)
  - `CardDescription` (props: `className`)
  - `CardAction` (props: `className`)
  - `CardContent` (props: `className`)
  - `CardFooter` (props: `className`, `children`): Rodapé do card: a linha da ação. As ações ficam no lado DIREITO; no celular (abaixo de 640 px), os botões ocupam a largura toda, um embaixo do outro, o principal em cima (escreva a secundária antes da principal).
- **Onde ver:** Cards › Card sólido (`cards#card-solido`) · Cards › Anatomia do card (`cards#card-anatomy`) · Cards › Botões em cards (`cards#card-actions`) · e mais 46 seções (ver `catalogo.json`)

### card-de-artigo

- **Arquivo:** [src/app/components/ui/card-de-artigo.tsx](src/app/components/ui/card-de-artigo.tsx)
- **Quando usar:** CardDeArtigo (artigo, insight ou notícia): É o CardDePublicacao (ui/card-de-publicacao.tsx), o card de publicação do DS, com "Ler artigo" como convite. Mesmas props de antes (titulo, href, resumo, imagem, alt, categoria, data, tempoDeLeitura, selo, formato, novaAba, nivel, textos, className). O tempo de leitura fica à esquerda e "Ler artigo →" à direita da linha da ação, depois do divisor (regra da ação nos cards).
- **Componentes:**
  - `CardDeArtigo` (props: `textos`)
- **Funções e constantes:** `htmlDoCardDeArtigo`
- **Onde ver:** Seções do site › Card de artigo (`secoes-site#secoes-artigos`) · Padrões do site › Entrada ao rolar (`site#site-entrada`)

### card-de-convite

- **Arquivo:** [src/app/components/ui/card-de-convite.tsx](src/app/components/ui/card-de-convite.tsx)
- **Quando usar:** CardDeConvite (convite que fecha uma página): O convite principal de uma página de apresentação: mídia redonda (foto de quem convida ou um ícone), título, texto, assinatura opcional e a ação. Por exemplo, um card "Vamos construir juntos?" no fim da página.
- **Componentes:**
  - `CardDeConvite` (props: `foto`, `fotoAlt`, `icone`, `selo`, `titulo`, `texto`, `assinatura`, `acao`, `secundaria`, `nivelTitulo`, `className`, `id`)
- **Funções e constantes:** `htmlDoCardDeConvite`
- **Onde ver:** Seções do site › Card de convite (`secoes-site#secoes-convite`)

### card-de-depoimento

- **Arquivo:** [src/app/components/ui/card-de-depoimento.tsx](src/app/components/ui/card-de-depoimento.tsx)
- **Quando usar:** CardDeDepoimento (depoimento de cliente, par ou de quem usou a plataforma): O cartão padrão de depoimento nos dois design systems: o ícone de aspas, o depoimento em cima e, depois de um divisor, a pessoa (foto ou iniciais, nome, cargo e, opcional, a origem, como "Recomendação no LinkedIn").
- **Componentes:**
  - `CardDeDepoimento` (props: `nome`, `cargo`, `foto`, `origem`, `perfil`, `loja`, `nota`, `children`, `className`, `onPointerMove`)
- **Onde ver:** Seções do site › Card de depoimento (`secoes-site#secoes-depoimentos`) · Templates › Landing page (`templates#template-landing`)

### card-de-navegacao

- **Arquivo:** [src/app/components/ui/card-de-navegacao.tsx](src/app/components/ui/card-de-navegacao.tsx)
- **Quando usar:** CardDeNavegacao (card que leva a outra página): Um card inteiro clicável que leva a outra página ou seção: ícone na base, título, uma frase e a seta. Era o NavCard da página Começar do DS (só demonstração) e serve às grades "Explore" e aos atalhos de uma área administrativa. Para um item de ação dentro de uma lista, use a LinhaDeLista.
- **Componentes:**
  - `CardDeNavegacao` (props: `titulo`, `descricao`, `icone`, `href`, `onClick`, `selo`, `className`)
- **Onde ver:** Seções do site › Números e cards de navegação (`secoes-site#secoes-numeros`) · Início › Tudo no sistema (`overview#home-explore`) · Primeiros passos › O que é o Design System Dani Moscatelli? (`get-started#gs-overview`) · e mais 3 seções (ver `catalogo.json`)

### card-de-publicacao

- **Arquivo:** [src/app/components/ui/card-de-publicacao.tsx](src/app/components/ui/card-de-publicacao.tsx)
- **Quando usar:** CardDePublicacao (artigo, novidade, notícia, promoção) — o card de publicação do DS
- **Componentes:**
  - `CardDePublicacao` (props: `titulo`, `href`, `resumo`, `imagem`, `alt`, `categoria`, `data`, `info`, `tempoDeLeitura`, `selo`, `formato`, `novaAba`, `nivel`, `textos`, `className`)
- **Funções e constantes:** `htmlDoCardDePublicacao`
- **Onde ver:** Cards › Card de publicação (`cards#card-publicacao`)

### card-de-rede-social

- **Arquivo:** [src/app/components/ui/card-de-rede-social.tsx](src/app/components/ui/card-de-rede-social.tsx)
- **Quando usar:** CardDeRedeSocial (convite para ver tudo numa rede social): O card "Veja todas as 35 recomendações na íntegra" de uma seção de depoimentos: o selo de verificado, o título, o texto e o botão em pílula que abre a rede ("Acessar Recomendações no LinkedIn"). Só no DS Dani Moscatelli, na área das redes sociais, junto do LinkDeRedeSocial.
- **Componentes:**
  - `CardDeRedeSocial` (props: `titulo`, `descricao`, `href`, `rotuloDoBotao`, `rede`, `nivel`, `novaAba`, `className`)
- **Funções e constantes:** `htmlDoCardDeRedeSocial`
- **Onde ver:** Seções do site › Card de rede social (`secoes-site#secoes-card-rede-social`)

### card-de-resultado

- **Arquivo:** [src/app/components/ui/card-de-resultado.tsx](src/app/components/ui/card-de-resultado.tsx)
- **Quando usar:** Card de resultado e resumo de resultado. Mostra o resultado de uma pergunta, de um comparativo ou de qualquer distribuição com uma resposta que se destaca, sempre na mesma ordem: 1. cabeçalho: rótulo pequeno ("Pergunta 6"), o título (a pergunta) e a linha de contexto ("48 responderam"); 2.
- **Componentes:**
  - `ResumoDeResultado` (props: `rotulo`, `valor`, `formato`, `formatar`, `apoio`, `icone`, `className`): Resumo de resultado: o CardIndicador do DS com o recheio do "resumo" (rótulo do que se mede, o número grande e a resposta).
  - `CardDeResultado` (props: `rotulo`, `titulo`, `respostas`, `contexto`, `resumo`, `itens`, `formatar`, `ordenar`, `destaque`, `children`, `notas`, `extra`, `dados`, `recolherNoCelular`, `expandido`, `vazio`, `carregando`, `nivel`, `rotulos`, `className`, `id`): Card de resultado: cabeçalho (rótulo, título, quantos responderam), o resumo em destaque (ResumoDeResultado), o gráfico (barras ou children), notas e "Ver números". Card do DS só de borda; o resumo é um CardIndicador dentro dele.
- **Onde ver:** Gráficos › Resumo de resultado (`graficos#resumo-de-resultado`) · Gráficos › Card de resultado (`graficos#card-de-resultado`)

### card-frente

- **Arquivo:** [src/app/components/ui/card-frente.tsx](src/app/components/ui/card-frente.tsx)
- **Quando usar:** CardDeFrente e GradeDeFrentes (card com luz: frentes de atuação, serviços, eixos de um programa)
- **Componentes:**
  - `CardDeFrente` (props: `numero`, `icone`, `titulo`, `subtitulo`, `descricao`, `temas`, `rotuloTemas`, `tom`, `mostrarNumero`, `barra`, `nivelTitulo`, `className`, `onPointerMove`)
  - `GradeDeFrentes` (props: `rotulo`, `className`, `children`): Grade de 3/2 colunas; no celular, um card por linha. Para a entrada em cascata do site: <SurgirAoRolar as={GradeDeFrentes} escalonar>…cards…</SurgirAoRolar>.
- **Funções e constantes:** `htmlDoCardDeFrente`
- **Onde ver:** Padrões do site › Entrada ao rolar (`site#site-entrada`) · Padrões do site › Card com luz (`site#site-frentes`)

### carousel

- **Arquivo:** [src/app/components/ui/carousel.tsx](src/app/components/ui/carousel.tsx)
- **Quando usar:** Lista horizontal que desliza, com botões de anterior e próximo.
- **Componentes:**
  - `Carousel` (props: `orientation`, `opts`, `setApi`, `plugins`, `className`, `children`)
  - `CarouselContent` (props: `className`)
  - `CarouselItem` (props: `className`)
  - `CarouselPrevious` (props: `className`, `variant`, `size`)
  - `CarouselNext` (props: `className`, `variant`, `size`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### carrossel-de-depoimentos

- **Arquivo:** [src/app/components/ui/carrossel-de-depoimentos.tsx](src/app/components/ui/carrossel-de-depoimentos.tsx)
- **Quando usar:** CarrosselDeDepoimentos (os cards de depoimento lado a lado, com as setas embaixo)
- **Componentes:**
  - `CarrosselDeDepoimentos` (props: `rotulo`, `textos`, `className`, `children`)
- **Onde ver:** Seções do site › Carrossel de depoimentos (`secoes-site#secoes-carrossel-depoimentos`) · Seções do site › Card de depoimento (`secoes-site#secoes-depoimentos`)

### cartao-de-escolha

- **Arquivo:** [src/app/components/ui/cartao-de-escolha.tsx](src/app/components/ui/cartao-de-escolha.tsx)
- **Quando usar:** Cartão de escolha (CartaoDeEscolha, dentro de um GrupoDeCartoesDeEscolha): escolha única entre poucas opções grandes, com ícone, título e uma linha de explicação. Trazido do FindLook Design System, com o mesmo nome e a mesma API; no DM, substitui cartões selecionáveis feitos à mão (opções "não sei" de um questionário, "Meu negócio é…" de uma gaveta de contato).
- **Componentes:**
  - `GrupoDeCartoesDeEscolha` (props: `value`, `defaultValue`, `onValueChange`, `colunas`, `name`, `disabled`, `required`, `className`, `children`)
  - `CartaoDeEscolha` (props: `valor`, `titulo`, `descricao`, `icone`, `desabilitado`, `id`, `className`)
- **Onde ver:** Campos › Cartões de escolha (`campos#campos-escolha`) · Etapas (Stepper) › Área de conteúdo (`stepper#stepper-conteudo`) · Etapas (Stepper) › Visão geral (`stepper#stepper-demo`) · e mais 2 seções (ver `catalogo.json`)

### cartao-flutuante

- **Arquivo:** [src/app/components/ui/cartao-flutuante.tsx](src/app/components/ui/cartao-flutuante.tsx)
- **Quando usar:** CartaoFlutuante (selo de contexto sobre uma foto do hero): Os cartõezinhos que flutuam sobre a foto de um hero ("Design & UX · Protótipo em validação", "Pesquisa · Entrevistas com usuários"), em sites e landing pages. Ícone na base, título e uma linha de estado com o ponto colorido.
- **Componentes:**
  - `CartaoFlutuante` (props: `icone`, `titulo`, `estado`, `tom`, `flutuar`, `atraso`, `decorativo`, `className`)
- **Onde ver:** Seções do site › Cartão flutuante e luzes (`secoes-site#secoes-flutuantes`) · Hero › Hero (`hero#hero`)

### chart

- **Arquivo:** [src/app/components/ui/chart.tsx](src/app/components/ui/chart.tsx)
- **Quando usar:** Format: { THEME_NAME: CSS_SELECTOR }
- **Componentes:**
  - `ChartContainer` (props: `id`, `className`, `children`, `config`)
  - `ChartStyle` (props: `id`, `config`)
  - `ChartTooltipContent` (props: `active`, `payload`, `className`, `indicator`, `hideLabel`, `hideIndicator`, `label`, `labelFormatter`, `labelClassName`, `formatter`, `color`, `nameKey`, `labelKey`)
  - `ChartLegendContent` (props: `className`, `hideIcon`, `payload`, `verticalAlign`, `nameKey`)
- **Funções e constantes:** `ChartTooltip`, `ChartLegend`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### checkbox

- **Arquivo:** [src/app/components/ui/checkbox.tsx](src/app/components/ui/checkbox.tsx)
- **Quando usar:** Caixa de seleção. O desenho tem 20 px, QUADRADO, com cantos de 6 px (--radius-xs: com 8 px parecia redonda e se confundia com o rádio); no toque (celular ou tela de dedo) a área clicável cresce para 44 × 44 px em volta dele, com margem negativa, sem mudar o tamanho do desenho nem o espaço que ele ocupa.
- **Componentes:**
  - `Checkbox` (props: `className`)
- **Onde ver:** Botões › Botão suave (`buttons#botao-suave`) · Botões › Controle segmentado (`buttons#segmented`) · Campos › Prefixo, sufixo e desabilitado (`campos#campo-com-prefixo`) · e mais 4 seções (ver `catalogo.json`)

### chip-de-estado

- **Arquivo:** [src/app/components/ui/chip-de-estado.tsx](src/app/components/ui/chip-de-estado.tsx)
- **Quando usar:** Chip de estado (a etiqueta de estado): o estado de um item (mensagem, candidatura, pedido) sempre em texto e com um ícone, no tom do estado. Regra: estado nunca só por cor ou forma; o texto é obrigatório. Vai na coluna do fim de uma LinhaDeLista (tags e ações), que no celular desce para uma linha própria embaixo do texto.
- **Componentes:**
  - `ChipDeEstado` (props: `tom`, `icone`, `tamanho`, `ponto`, `className`, `children`)
- **Onde ver:** Exibição de dados › Tabela (`data#table`) · Rótulos › Etiqueta de estado (`badges#etiqueta-de-estado`) · Campos › Item marcável (`campos#item-marcavel`) · e mais 18 seções (ver `catalogo.json`)

### chip-filtravel

- **Arquivo:** [src/app/components/ui/chip-filtravel.tsx](src/app/components/ui/chip-filtravel.tsx)
- **Quando usar:** ChipFiltravel e GrupoDeChipsFiltraveis (filtros em pílulas): Filtros rápidos acima de uma lista (status, assunto, tipo), uma ou várias opções ao mesmo tempo. Era o padrão "Chips (filtráveis)" de Rótulos e o assunto do contato da landing, só em demonstração.
- **Componentes:**
  - `ChipFiltravel` (props: `ativo`, `onAtivoChange`, `contagem`, `icone`, `className`, `children`, `onClick`)
  - `GrupoDeChipsFiltraveis` (props: `opcoes`, `valor`, `onValorChange`, `multiplo`, `rotulo`, `className`)
- **Onde ver:** Rótulos › Chips de filtro (`badges#chips-filtraveis`) · Campos › Chips de filtro (`campos#campos-chips`) · Feedback (`feedback`, fora das seções) · e mais 1 seções (ver `catalogo.json`)

### citacao

- **Arquivo:** [src/app/components/ui/citacao.tsx](src/app/components/ui/citacao.tsx)
- **Quando usar:** Citacao (frase em destaque com autoria): Uma fala de cliente, participante ou especialista em destaque, como os depoimentos curtos de uma página de apresentação e o texto original citado num relatório. Para uma grade de depoimentos com foto, use o CardDeDepoimento.
- **Componentes:**
  - `Citacao` (props: `children`, `autor`, `papel`, `cite`, `tamanho`, `className`)
- **Onde ver:** Seções do site › Citação (`secoes-site#secoes-citacao`)

### collapsible

- **Arquivo:** [src/app/components/ui/collapsible.tsx](src/app/components/ui/collapsible.tsx)
- **Quando usar:** Mostra e esconde um bloco de conteúdo.
- **Componentes:**
  - `Collapsible`
  - `CollapsibleTrigger`
  - `CollapsibleContent`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### command

- **Arquivo:** [src/app/components/ui/command.tsx](src/app/components/ui/command.tsx)
- **Quando usar:** Paleta de comandos com busca (Ctrl+K).
- **Componentes:**
  - `Command` (props: `className`)
  - `CommandDialog` (props: `title`, `description`, `children`, `filter`, `shouldFilter`, `loop`, `value`, `onValueChange`): CommandDialog (igual nos dois DS): o título e a descrição ficam dentro da janela (escondidos na tela, lidos por leitores de tela), como o Radix pede.
  - `CommandInput` (props: `className`)
  - `CommandList` (props: `className`)
  - `CommandEmpty`
  - `CommandGroup` (props: `className`)
  - `CommandSeparator` (props: `className`)
  - `CommandItem` (props: `className`)
  - `CommandShortcut` (props: `className`)
- **Onde ver:** Overlays › Janela e busca de comandos (`overlays#janelas-e-cabecalho`)

### confete

- **Arquivo:** [src/app/components/ui/confete.tsx](src/app/components/ui/confete.tsx)
- **Quando usar:** Confete (comemoração de um envio que deu certo): Para a tela final de um cadastro: papeizinhos que caem do topo da tela balançando, por cerca de 3 s, e somem aos poucos no 4º segundo. Desenhado num canvas por cima da página, que não recebe clique nem toque e é retirado no fim.
- **Componentes:**
  - `Confete` (props: `ativo`, `quantidade`, `duracao`, `cores`): Componente: dispara o confete quando `ativo` passa a true. Não desenha nada no lugar onde está.
- **Funções e constantes:** `CORES_DO_CONFETE`, `dispararConfete`
- **Onde ver:** Feedback › Confete na conquista (`feedback#confete`) · Rótulos (`badges`, fora das seções)

### context-menu

- **Arquivo:** [src/app/components/ui/context-menu.tsx](src/app/components/ui/context-menu.tsx)
- **Quando usar:** Menu aberto com o botão direito.
- **Componentes:**
  - `ContextMenu`
  - `ContextMenuTrigger`
  - `ContextMenuGroup`
  - `ContextMenuPortal`
  - `ContextMenuSub`
  - `ContextMenuRadioGroup`
  - `ContextMenuSubTrigger` (props: `className`, `inset`, `children`)
  - `ContextMenuSubContent` (props: `className`)
  - `ContextMenuContent` (props: `className`)
  - `ContextMenuItem` (props: `className`, `inset`, `variant`)
  - `ContextMenuCheckboxItem` (props: `className`, `children`, `checked`)
  - `ContextMenuRadioItem` (props: `className`, `children`)
  - `ContextMenuLabel` (props: `className`, `inset`)
  - `ContextMenuSeparator` (props: `className`)
  - `ContextMenuShortcut` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### contrast

- **Arquivo:** [src/app/components/ui/contrast.ts](src/app/components/ui/contrast.ts)
- **Quando usar:** Utilitários de contraste (WCAG 2.x) para avaliar texto sobre vidro.
- **Funções e constantes:** `parseColor`, `resolveCssColor`, `over`, `luminance`, `contrastRatio`, `AA`, `formatRatio`
- **Onde ver:** Cards › Card de vidro (`cards#card-vidro`) · Cards › Vidro: acabamentos (`cards#card-glass`) · Cards › Vidro por fundo (`cards#card-glass-fundos`) · e mais 1 seções (ver `catalogo.json`)

### conversa

- **Arquivo:** [src/app/components/ui/conversa.tsx](src/app/components/ui/conversa.tsx)
- **Quando usar:** Conversa (histórico de mensagens em balões): A troca de mensagens entre duas partes, como a resposta por e-mail numa área administrativa e o convite numa simulação de uma página de apresentação. As mensagens de quem usa o sistema ("eu") ficam no cinza de apoio (--secondary); as da outra pessoa ("outro"), no card com borda. Nunca o rosa de selecionado nem a primária cheia: balão não é botão nem seleção.
- **Componentes:**
  - `Conversa` (props: `className`, `children`, `rotulo`, `alinhamento`, `rolagem`)
  - `BalaoDaConversa` (props: `autor`, `nome`, `quando`, `avatar`, `estado`, `textoDoEstado`, `naoLida`, `depois`, `citacao`, `imagem`, `children`, `className`)
  - `SeparadorDaConversa` (props: `children`, `className`)
  - `IndicadorDeDigitacao` (props: `autor`, `avatar`, `rotulo`, `texto`, `icone`, `className`)
- **Onde ver:** Peças da área administrativa › Conversa (`pecas-admin#admin-conversa`) · Motion Design › Loaders e progresso (`motion#loaders`) · Peças da área administrativa › Caixa de entrada (`pecas-admin#admin-caixa`) · e mais 2 seções (ver `catalogo.json`)

### curva-secao

- **Arquivo:** [src/app/components/ui/curva-secao.tsx](src/app/components/ui/curva-secao.tsx)
- **Quando usar:** CurvaSecao (divisor curvo entre seções): Borda curva e suave entre uma seção clara e uma escura (por exemplo, antes de uma seção "Onde podemos atuar"). É um SVG decorativo, de ponta a ponta, que se estica na largura (preserveAspectRatio="none") e fica dentro da seção, por cima do fundo dela:
- **Componentes:**
  - `CurvaSecao` (props: `posicao`, `cor`, `className`)
- **Onde ver:** Padrões do site › Divisores curvos (`site#site-curvas`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Curva entre seções (`navegacao-landing#nav-curva`) · e mais 2 seções (ver `catalogo.json`)

### diagrama-de-ecossistema

- **Arquivo:** [src/app/components/ui/diagrama-de-ecossistema.tsx](src/app/components/ui/diagrama-de-ecossistema.tsx)
- **Quando usar:** DiagramaDeEcossistema (centro com as partes em volta: a "roda do ecossistema"): Um centro ("12 setores · Expertises conectadas"), as especialidades em pétalas em volta dele e, num anel de fora, os setores, cada um ligado ao anel por uma linha. Use no lugar de etiquetas e cards soltos quando as partes giram em volta de um centro.
- **Componentes:**
  - `DiagramaDeEcossistema` (props: `centro`, `itens`, `anelExterno`, `rotulo`, `rotuloDosItens`, `rotuloDoAnelExterno`, `animar`, `raiz`, `className`)
- **Onde ver:** Seções do site › Diagrama do ecossistema (`secoes-site#secoes-ecossistema`)

### dialog

- **Arquivo:** [src/app/components/ui/dialog.tsx](src/app/components/ui/dialog.tsx)
- **Quando usar:** Janela modal para tarefas que pedem foco.
- **Componentes:**
  - `Dialog`
  - `DialogTrigger`
  - `DialogPortal`
  - `DialogClose`
  - `DialogOverlay` (props: `className`)
  - `DialogContent` (props: `className`, `children`)
  - `DialogHeader` (props: `className`)
  - `DialogFooter` (props: `className`)
  - `DialogTitle` (props: `className`)
  - `DialogDescription` (props: `className`)
- **Onde ver:** Overlays › Diálogos (`overlays#dialogs`) · Overlays › Janela e busca de comandos (`overlays#janelas-e-cabecalho`)

### dica-de-grafico

- **Arquivo:** [src/app/components/ui/dica-de-grafico.tsx](src/app/components/ui/dica-de-grafico.tsx)
- **Quando usar:** DicaDeGrafico (tipo 4 do padrão de balões): o valor do ponto, da barra ou da fatia, com a cor da série, no mesmo balão dos outros tipos (branco, borda fina, cantos de 12 px, sombra média e a seta com borda apontando para o ponto). Três peças, todas daqui:
- **Componentes:**
  - `DicaDeGrafico` (props: `titulo`, `linhas`, `seta`, `deslocamentoDaSeta`, `className`, `style`)
  - `DicasDoGrafico` (props: `emSvg`): Mostra a DicaDeGrafico das partes com `data-dica` do bloco em que está (o elemento pai). Mouse: ao passar; toque: ao tocar, e fecha ao tocar fora; Esc e rolagem fecham. O balão vai para o fim da página (portal), por cima de tudo.
  - `ConteudoDaDicaDeGrafico` (props: `active`, `payload`, `label`, `formatar`, `formatarTitulo`, `nomes`, `semNome`): O conteúdo do balão no Recharts. Use com propsDaDicaDeGrafico, que põe o balão centrado acima do ponto.
- **Funções e constantes:** `lerDica`, `propsDaDicaDeGrafico`
- **Onde ver:** Exibição de dados › Gráficos (`data#charts`) · Overlays › 4. Tooltip de gráfico (`overlays#tooltip-grafico`) · Templates › Dashboard (`templates#template-dashboard`) · e mais 1 seções (ver `catalogo.json`)

### divisor-do-card

- **Arquivo:** [src/app/components/ui/divisor-do-card.tsx](src/app/components/ui/divisor-do-card.tsx)
- **Quando usar:** Divisor do rodapé do card: o Separator do design system (1 px, --border). O Card horizontal mostra este divisor acima das ações (card com ação: divisor e botão no canto inferior direito). Cada design system aponta para o próprio divisor.
- **Componentes:**
  - `DivisorDoCard` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### doodle-texture

- **Arquivo:** [src/app/components/ui/doodle-texture.tsx](src/app/components/ui/doodle-texture.tsx)
- **Quando usar:** DoodleTexture (textura doodle): Padrão de ícones de traço, sem emenda, no universo da marca: pesquisa, inovação, UX, UI, usuário, jornada, post-it e design thinking. O desenho vem de `public/texturas/doodle-studio-traco.svg` e é aplicado como máscara, então a cor do traço é qualquer token (sólida, sem transparência) e segue o tema.
- **Componentes:**
  - `DoodleTexture` (props: `scale`, `color`, `position`, `className`, `style`)
- **Funções e constantes:** `doodleTextureFiles`
- **Onde ver:** Fundos › Textura doodle (`backgrounds#doodle-bg`) · Cards › Vidro: acabamentos (`cards#card-glass`) · Cards › Vidro por fundo (`cards#card-glass-fundos`) · e mais 2 seções (ver `catalogo.json`)

### drawer

- **Arquivo:** [src/app/components/ui/drawer.tsx](src/app/components/ui/drawer.tsx)
- **Quando usar:** Painel que sobe da parte de baixo da tela (celular).
- **Componentes:**
  - `Drawer`
  - `DrawerTrigger`
  - `DrawerPortal`
  - `DrawerClose`
  - `DrawerOverlay` (props: `className`)
  - `DrawerContent` (props: `className`, `children`, `container`)
  - `DrawerHeader` (props: `className`)
  - `DrawerFooter` (props: `className`)
  - `DrawerTitle` (props: `className`)
  - `DrawerDescription` (props: `className`)
- **Onde ver:** Templates › Landing page (`templates#template-landing`)

### dropdown-menu

- **Arquivo:** [src/app/components/ui/dropdown-menu.tsx](src/app/components/ui/dropdown-menu.tsx)
- **Quando usar:** Menu de ações aberto por um botão.
- **Componentes:**
  - `DropdownMenu`
  - `DropdownMenuPortal`
  - `DropdownMenuTrigger`: forwardRef: funciona como filho de um Radix com asChild (por exemplo, dentro da Dica, o balão de ajuda).
  - `DropdownMenuContent` (props: `className`, `sideOffset`)
  - `DropdownMenuGroup`
  - `DropdownMenuItem` (props: `className`, `inset`, `variant`)
  - `DropdownMenuCheckboxItem` (props: `className`, `children`, `checked`)
  - `DropdownMenuRadioGroup`
  - `DropdownMenuRadioItem` (props: `className`, `children`)
  - `DropdownMenuLabel` (props: `className`, `inset`)
  - `DropdownMenuSeparator` (props: `className`)
  - `DropdownMenuShortcut` (props: `className`)
  - `DropdownMenuSub`
  - `DropdownMenuSubTrigger` (props: `className`, `inset`, `children`)
  - `DropdownMenuSubContent` (props: `className`)
- **Onde ver:** Overlays › Dropdown (`overlays#dropdown`)

### escala-de-notas

- **Arquivo:** [src/app/components/ui/escala-de-notas.tsx](src/app/components/ui/escala-de-notas.tsx)
- **Quando usar:** EscalaDeNotas e GrupoDeEscalas (uma nota numa escala numerada): Por exemplo, numa pesquisa: Qualidade, Estética e Variedade, de 1 a 10. Serve a qualquer nota curta: 1 a 10, 0 a 10 (NPS), 1 a 5. GrupoDeEscalas junta várias escalas num só card, separadas por divisor.
- **Componentes:**
  - `EscalaDeNotas` (props: `rotulo`, `descricao`, `minimo`, `maximo`, `valor`, `onValorChange`, `rotuloMinimo`, `rotuloMaximo`, `erro`, `desabilitado`, `name`, `obrigatorio`, `className`)
  - `GrupoDeEscalas` (props: `children`, `className`): Várias escalas num só card, separadas por divisor (como os três aspectos da pesquisa).
- **Onde ver:** Campos › Escala de notas (`campos#escala-de-notas`)

### escolha-ordenada

- **Arquivo:** [src/app/components/ui/escolha-ordenada.tsx](src/app/components/ui/escolha-ordenada.tsx)
- **Quando usar:** EscolhaOrdenada (escolher até N opções, na ordem dos toques): Para perguntas de pesquisa como "Escolha até 3, na ordem". Classifica sem arrastar: o primeiro toque é o 1º lugar, o próximo toque fica com o próximo lugar livre; tocar de novo numa escolhida tira-a, e as que vinham depois sobem uma posição. Com o máximo atingido, as outras ficam travadas (a exclusiva continua livre).
- **Componentes:**
  - `EscolhaOrdenada` (props: `opcoes`, `valor`, `onValorChange`, `maximo`, `rotulo`, `erro`, `desabilitado`, `somenteLeitura`, `name`, `textos`, `className`)
- **Funções e constantes:** `proximaOrdem`
- **Onde ver:** Campos › Escolha ordenada (`campos#escolha-ordenada`)

### estado-vazio

- **Arquivo:** [src/app/components/ui/estado-vazio.tsx](src/app/components/ui/estado-vazio.tsx)
- **Quando usar:** EstadoVazio, EstadoFinal e PaginaDeErro: as três telas "sem conteúdo" do DS. Mesma API nos dois DS (FindLook e Dani Moscatelli).
- **Componentes:**
  - `EstadoVazio` (props: `icone`, `titulo`, `descricao`, `acoes`, `tom`, `tamanho`, `variante`, `nivel`, `ilustracao`, `moldura`, `className`)
  - `EstadoFinal` (props: `tom`, `icone`, `titulo`, `descricao`, `acoes`, `nivel`, `focarAoAparecer`, `comemorar`, `children`, `className`)
  - `PaginaDeErro` (props: `codigo`, `ilustracao`, `titulo`, `descricao`, `acoes`, `telaCheia`, `moldura`, `selo`, `abaixoDoCabecalho`, `elemento`, `className`)
- **Onde ver:** Molduras e estados › Página de erro (404) (`molduras#molduras-erro`) · Feedback › Confete na conquista (`feedback#confete`) · Rótulos › Estados vazios (`badges#empty-states`) · e mais 11 seções (ver `catalogo.json`)

### etiqueta

- **Arquivo:** [src/app/components/ui/etiqueta.tsx](src/app/components/ui/etiqueta.tsx)
- **Quando usar:** Etiquetas: os tipos: "A gente não vai levar por exemplo tag do Hero, a gente vai levar tipos ... e explicar em que situações eles são usados, ou seja criando um modelo a ser replicado." Cada tipo tem um papel só, o mesmo desenho em qualquer página e a mesma API nos dois design systems (Dani Moscatelli e FindLook):
- **Componentes:**
  - `EtiquetaComMarcador` (props: `marcador`, `variante`, `tamanho`, `className`, `children`)
  - `EtiquetaDeSecao` (props: `className`, `children`): A etiqueta acima do título de uma seção: uma por seção, sem ponto, sem ícone e sem clique.
  - `EtiquetaDeTema` (props: `className`): Um tema (área, segmento, assunto). É um item de lista (<li>): use dentro do GrupoDeEtiquetasDeTema. Para um tema sozinho no meio de um texto, use a classe .ds-etiqueta-tema num <span>.
  - `GrupoDeEtiquetasDeTema` (props: `className`): A lista dos temas de um item (<ul>), quebrando de linha com 8 px entre eles. Dê um aria-label ("Temas", "Áreas").
- **Funções e constantes:** `htmlDaEtiquetaComMarcador`, `htmlDaEtiquetaDeSecao`, `htmlDasEtiquetasDeTema`
- **Onde ver:** Rótulos › Etiqueta com marcador (`badges#etiqueta-com-marcador`) · Rótulos › Etiqueta de seção (`badges#etiqueta-de-secao`) · Rótulos › Etiqueta de tema (`badges#etiqueta-de-tema`) · e mais 14 seções (ver `catalogo.json`)

### faixa-de-logos

- **Arquivo:** [src/app/components/ui/faixa-de-logos.tsx](src/app/components/ui/faixa-de-logos.tsx)
- **Quando usar:** FaixaDeLogos (empresas atendidas, parceiros, imprensa): Uma faixa de logos que corre devagar, como uma seção "Empresas atendidas" numa página de apresentação. O FindLook DS tem a FaixaDeParceiros, com a mesma ideia.
- **Componentes:**
  - `FaixaDeLogos` (props: `logos`, `rotulo`, `duracao`, `colorirAoPassar`, `silhueta`, `textos`, `className`)
- **Onde ver:** Seções do site › Faixa de logos (`secoes-site#secoes-logos`)

### form

- **Arquivo:** [src/app/components/ui/form.tsx](src/app/components/ui/form.tsx)
- **Quando usar:** Base de formulário (react-hook-form) com rótulo, mensagem e erros.
- **Componentes:**
  - `FormField`
  - `FormItem` (props: `className`)
  - `FormLabel` (props: `className`)
  - `FormControl`
  - `FormDescription` (props: `className`)
  - `FormMessage` (props: `className`)
- **Funções e constantes:** `Form`, `useFormField`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### glass-card

- **Arquivo:** [src/app/components/ui/glass-card.tsx](src/app/components/ui/glass-card.tsx)
- **Quando usar:** GlassCard (card glassmorphism): Superfície translúcida com desfoque do fundo, borda clara e um fio de luz no topo. Só funciona sobre um fundo com cor, gradiente ou imagem; sobre fundo liso vira um card comum. Use para poucos elementos em destaque (hero, resumo, chamada); não para listas longas nem para leitura extensa. Com prefers-reduced-transparency o card vira sólido.
- **Componentes:**
  - `GlassCard` (props: `finish`, `intensity`, `tone`, `tint`, `interactive`, `opacity`, `blur`, `className`, `style`, `children`)
  - `GlassScene` (props: `dark`, `className`, `children`)
- **Funções e constantes:** `glassSceneTexture`, `glassOpacityTable`, `glassTextContrast`
- **Onde ver:** Cards › Vidro com conteúdo (`cards#card-glass-conteudo`) · Seções do site › Card de depoimento (`secoes-site#secoes-depoimentos`) · Templates › Ícone com base (`templates#template-icone-com-base`) · e mais 3 seções (ver `catalogo.json`)

### grade-de-cards

- **Arquivo:** [src/app/components/ui/grade-de-cards.tsx](src/app/components/ui/grade-de-cards.tsx)
- **Quando usar:** No servidor (renderização no servidor) não existe layout: useEffect lá, useLayoutEffect no navegador.
- **Componentes:**
  - `SemOrientacaoHerdada` (props: `children`): Zera a orientação herdada: um card dentro de outro card não herda a orientação da grade de fora.
  - `GradeDeCards` (props: `colunas`, `larguraMinima`, `limiteDeDiferenca`, `layout`, `onLayoutChange`, `className`, `style`, `children`)
  - `ItemDaGrade` (props: `className`): ItemDaGrade: item com um rótulo em cima do card. Estica o último filho (o card) até a base da linha, para os cards da linha terem a mesma altura.
- **Funções e constantes:** `LIMITE_DE_DIFERENCA`, `FATOR_DE_VOLTA`, `passaDoLimite`, `useOrientacaoDoCard`
- **Onde ver:** Grid e espaçamento › Ritmo vertical (`grid#grid-ritmo`) · Design Tokens › O que são tokens (`tokens#tokens-intro`) · Usabilidade › Status do sistema (`usability#ux-feedback`) · e mais 163 seções (ver `catalogo.json`)

### grade-de-miniaturas

- **Arquivo:** [src/app/components/ui/grade-de-miniaturas.tsx](src/app/components/ui/grade-de-miniaturas.tsx)
- **Quando usar:** Grade de miniaturas (igual nos dois DS): poucas fotos pequenas, quadradas, com o nome e uma linha de detalhe embaixo, para dar uma ideia do que existe (as peças de uma ideia de post num plano de divulgação, os trabalhos de um projeto). Não é a galeria de envio (ImageGrid, com capa e remover) nem uma vitrine (ProductCard).
- **Componentes:**
  - `GradeDeMiniaturas` (props: `itens`, `colunas`, `maximo`, `vazio`, `rotulo`, `comoLink`, `className`)
- **Onde ver:** Exibição de dados › Grade de miniaturas (`data#grade-de-miniaturas`)

### graficos-catalogo

- **Arquivo:** [src/app/components/ui/graficos-catalogo.tsx](src/app/components/ui/graficos-catalogo.tsx)
- **Quando usar:** Catálogo completo de gráficos: os modelos do catálogo de referência que não estão entre os recomendados. Mesmas regras de graficos-inteligencia.tsx: componentes de apresentação (dados por props), só os tokens de gráfico (--chart-1 a --chart-N, --chart-neutral, --chart-grid, --chart-seq-*;
- **Componentes:**
  - `BarrasAgrupadas` (props: `grupos`, `series`, `maximo`, `rotulo`, `formatar`, `className`): Barras agrupadas, deitadas: em cada grupo, uma barra por série com o valor escrito no fim. O nome de cada série aparece em cima das barras do primeiro grupo (e na legenda).
  - `BarrasEmpilhadas` (props: `categorias`, `linhas`, `rotulo`, `formatar`, `className`): Barras empilhadas com o total escrito no fim. As partes não levam texto: embaixo de cada barra, uma linha com o valor de cada parte, na mesma ordem e com um ponto na cor dela.
  - `Pirulito` (props: `itens`, `destaques`, `ordenar`, `referencia`, `maximo`, `rotulo`, `formatar`, `className`): Pirulito: haste fina e um ponto no valor, escrito ao lado. Mais leve que barras quando há muitos itens.
  - `AreaEmpilhada` (props: `series`, `rotulosX`, `altura`, `rotulo`, `formatar`, `rotulos`, `className`): Área empilhada: o topo é o total; cada camada é a parte de uma série. Nome e último valor no fim de cada camada.
  - `Streamgraph` (props: `series`, `rotulosX`, `altura`, `rotulo`, `formatar`, `className`): Streamgraph: camadas empilhadas em torno de um eixo central, em curvas suaves. Mostra o volume e a mistura mudando no tempo; não serve para ler valores exatos (estão no fim de cada camada e na tabela).
  - `LinhaDoTempo` (props: `eventos`, `inicio`, `fim`, `marcas`, `rotulo`, `className`): Linha do tempo com espaçamento proporcional: cada evento é um ponto no eixo, com data e nome em faixas abaixo (as faixas se multiplicam quando os nomes não cabem lado a lado). Diferente do componente Timeline (lista de etapas).
  - `CalendarioDeCalor` (props: `dias`, `rotulo`, `formatar`, `className`, `rotulosDias`, `rotulosMeses`, `formatarData`): Calendário de calor: uma coluna por semana, uma linha por dia da semana, cor pela escala sequencial. O dia de maior valor fica contornado e escrito abaixo; o valor de cada dia aparece ao passar o cursor e na tabela.
  - `GraficoDeVelas` (props: `velas`, `altura`, `rotulo`, `formatar`, `rotulos`, `className`): Velas: em cada período, o traço vai da mínima à máxima e o corpo da abertura ao fechamento. Corpo cheio quando fechou acima da abertura, vazado quando fechou abaixo (a forma diz a direção, não só a cor).
  - `Pizza` (props: `partes`, `rotulo`, `formatarQuantidade`, `localidade`, `tamanho`, `className`): Pizza: mesmas regras da rosca (partes do maior para o menor, "Outros" em grafite no fim, percentual junto de cada fatia).
  - `Waffle` (props: `partes`, `rotulo`, `localidade`, `formatarQuantidade`, `nota`, `className`): Waffle: 100 quadrados, cada um é 1% do total; as partes se preenchem em ordem, da maior para a menor.
  - `Piramide` (props: `faixas`, `esquerda`, `direita`, `maximo`, `rotulo`, `formatar`, `className`): Pirâmide: dois grupos de costas um para o outro, faixa a faixa, com o valor escrito na ponta de cada barra.
  - `Dispersao` (props: `pontos`, `eixoX`, `eixoY`, `tendencia`, `altura`, `rotulo`, `rotulos`, `className`): Dispersão: um ponto por item em dois eixos. Os destaques ficam na cor primária e com o nome escrito.
  - `MatrizDeCorrelacao` (props: `variaveis`, `valores`, `destaque`, `localidade`, `rotulo`, `rotulos`, `className`): Matriz de correlação (metade de baixo, numa tabela de verdade): a cor mostra a força da relação, pela escala sequencial, e as listras mostram a direção (com listras: quando uma sobe, a outra desce).
  - `Radar` (props: `eixos`, `series`, `maximo`, `niveis`, `rotulo`, `formatar`, `className`): Radar: cada eixo é uma medida na mesma escala. A série em destaque é preenchida e tem os valores escritos junto do nome de cada eixo, fora da área; as outras são só contorno (tracejado), para não depender só da cor.
  - `CoordenadasParalelas` (props: `eixos`, `itens`, `altura`, `rotulo`, `className`): Coordenadas paralelas: compara itens em várias medidas de escalas diferentes; cada eixo mostra o próprio mínimo e máximo.
  - `Sankey` (props: `nos`, `ligacoes`, `altura`, `rotulo`, `formatar`, `className`): Sankey: fluxos entre etapas; a espessura de cada faixa é a quantidade. O nome e o valor de cada nó ficam escritos ao lado dele; a faixa em destaque fica no tom 1 e as outras no cinza de contexto (tom 6).
  - `RedeDeConexoes` (props: `nos`, `ligacoes`, `rotulo`, `formatar`, `className`): Rede de conexões em círculo: cada nó num ponto do círculo, ligações curvas por dentro, com espessura pela força. As ligações do nó em destaque ficam na cor primária; passar o cursor num nó realça as ligações dele.
  - `Histograma` (props: `valores`, `faixas`, `destaque`, `referencia`, `eixoX`, `altura`, `rotulo`, `formatar`, `className`): Histograma: quantos valores caem em cada faixa. A contagem fica escrita em cima de cada barra quando cabe.
  - `BoxPlot` (props: `grupos`, `eixo`, `rotulo`, `formatar`, `rotulos`, `className`): Box plot: a caixa vai do 1º ao 3º quartil (a metade do meio), o traço é a mediana, os bigodes vão até 1,5 × a caixa e os pontos vazados são valores fora do padrão. A mediana fica escrita ao lado de cada grupo.
  - `Violino` (props: `grupos`, `eixo`, `rotulo`, `formatar`, `rotulos`, `className`): Violino: o contorno mostra onde os valores se concentram em cada grupo (densidade estimada, espelhada). Dentro, a barra escura é a metade do meio e o ponto é a mediana, escrita ao lado do nome.
  - `Densidade` (props: `series`, `eixoX`, `altura`, `rotulo`, `rotulos`, `className`): Curvas de densidade: a forma de cada distribuição, suavizada, para comparar onde cada grupo se concentra. O nome de cada série fica escrito no pico da curva; o eixo vertical não tem unidade (só a forma importa).
  - `MapaDePontos` (props: `regioes`, `colunas`, `linhas`, `pontos`, `tipos`, `altura`, `nomesDasRegioes`, `rotulo`, `rotulos`, `className`): Mapa de pontos esquemático: cada ponto é um lugar (loja, unidade…) na posição aproximada que o produto informar. Os tipos mudam a forma e o tom; os destaques têm o nome escrito. Não é mapa em escala e não usa dados geográficos.
  - `MapaDeBolhas` (props: `regioes`, `colunas`, `linhas`, `bolhas`, `rotuloTamanho`, `formatar`, `altura`, `nomesDasRegioes`, `rotulo`, `rotulos`, `className`): Mapa de bolhas esquemático: uma bolha por lugar, com a área proporcional ao valor. Nome e valor ficam escritos embaixo da bolha, fora dela. Não é mapa em escala e não usa dados geográficos.
- **Funções e constantes:** `CORES_SERIES`, `quebrarTexto`, `resumoDaDistribuicao`
- **Onde ver:** Gráficos › (`graficos#graficos-catalogo-comparacao`) · Gráficos › (`graficos#graficos-catalogo-tempo`) · Gráficos › (`graficos#graficos-catalogo-composicao`) · e mais 4 seções (ver `catalogo.json`)

### graficos-inteligencia

- **Arquivo:** [src/app/components/ui/graficos-inteligencia.tsx](src/app/components/ui/graficos-inteligencia.tsx)
- **Quando usar:** No servidor (renderização no servidor) não existe layout: useEffect lá, useLayoutEffect no navegador.
- **Componentes:**
  - `DegradeDaArea` (props: `id`, `cor`, `topo`, `base`, `espelhado`)
  - `PontoDaCor` (props: `cor`, `className`): Ponto na cor da marca, antes de um valor escrito fora dela (liga o número à parte).
  - `TabelaDeDados` (props: `dados`, `legenda`, `className`): Tabela de dados (alternativa acessível ao gráfico e detalhamento para quem quer conferir).
  - `DescobertaVisual` (props: `tema`, `conclusao`, `contexto`, `children`, `porQueImporta`, `acao`, `dados`, `selo`, `numerar`, `rotulos`, `className`): Card de descoberta: conclusão, gráfico, por que importa, próximo passo e dados (recolhidos).
  - `CardDeInsight` (props: `tema`, `destaque`, `titulo`, `contexto`, `base`, `periodo`, `indicadores`, `barras`, `notaDasBarras`, `interpretacao`, `proximoPasso`, `href`, `onClick`, `rotulos`, `className`)
  - `EtiquetaDeNatureza` (props: `natureza`, `rotulo`, `className`): Etiqueta da natureza (sempre ícone + texto).
  - `BlocoDoInsight` (props: `natureza`, `titulo`, `rotulo`, `aviso`, `contorno`, `children`, `className`): Bloco do insight aberto (camada 2): etiqueta da natureza, título e conteúdo. Fato = números calculados pelo sistema; hipótese = leitura que precisa ser conferida (a IA nunca afirma causa); recomendação = o que fazer com isso.
  - `LegendaDoGrafico` (props: `itens`, `className`): Legenda compacta (sempre junto de rótulos diretos, nunca sozinha)
  - `GraficoDeRosca` (props: `partes`, `centro`, `rotulo`, `formatarQuantidade`, `localidade`, `tamanho`, `className`): Rosca de participação, no traço fino do DS: as partes nos tons por importância (da maior para a menor; a maior no tom 1), "Outros" em cinza de contexto no fim, percentuais escritos junto de cada parte e lista com nome, quantidade e …
  - `BarrasOrdenadas` (props: `itens`, `destaques`, `destaque`, `ordenar`, `posicao`, `cores`, `rotulo`, `formatar`, `comoLink`, `className`): Barras horizontais ordenadas, com o nome em cima e o valor escrito no fim de cada barra. Com `href` ou `onClick` nos itens, o gráfico vira uma lista ordenada (<ol>) em que cada linha inteira é um link ou um botão: o nome do link é o …
  - `LegendaSequencial` (props: `menos`, `mais`)
  - `MapaDeCalorPorRegiao` (props: `regioes`, `colunas`, `linhas`, `destaque`, `rotulo`, `formatar`, `rotulos`, `className`): Mapa de calor esquemático: cada região é um bloco numa grade, na posição aproximada (não é mapa em escala). As posições vêm por props; nada de dados geográficos é buscado. O nome fica escrito acima de cada bloco, fora da cor;
  - `GraficoDeHalteres` (props: `itens`, `series`, `maximo`, `rotulo`, `formatar`, `formatarDiferenca`, `className`): Halteres: para cada item, um ponto para cada medida ligados por uma linha; os valores ficam escritos nos pontos.
  - `GraficoDeLinhas` (props: `series`, `rotulosX`, `area`, `altura`, `zero`, `rotulo`, `formatar`, `className`): Linhas finas com o nome e o último valor escritos no fim de cada linha; passe o cursor para ler cada ponto. Cores: com uma série em `destaque`, ela fica no tom 1 e as outras no contexto (do tom 6 em diante);
  - `GraficoDeInclinacao` (props: `itens`, `periodos`, `destaques`, `altura`, `rotulo`, `formatar`, `className`): Duas colunas (antes e agora) ligadas por linhas: o destaque no tom 1 (um 2º no tom 2), o restante no cinza de contexto.
  - `Mosaico` (props: `itens`, `altura`, `rotulo`, `localidade`, `className`): Mosaico (treemap): a área de cada bloco é a fatia do total. Tons por importância, do maior bloco (tom 1) ao menor; "Outros" em cinza de contexto.
  - `BarrasEmpilhadas100` (props: `categorias`, `linhas`, `minimoParaRotulo`, `rotulo`, `localidade`, `className`): Barras 100%: cada linha soma 100%; o percentual de cada parte fica escrito logo acima dela. Categorias em ordem de importância.
  - `GraficoDeBolhas` (props: `itens`, `eixoX`, `eixoY`, `rotuloTamanho`, `formatarTamanho`, `altura`, `rotulo`, `className`): Bolhas: posição em dois eixos e tamanho como terceira medida. O destaque no tom 1; o restante no cinza de contexto.
  - `MapaDeCalorMatricial` (props: `linhas`, `colunas`, `valores`, `rotuloLinhas`, `destaque`, `rotulo`, `formatar`, `rotulos`, `className`): Matriz com a cor de cada célula pela escala sequencial. É uma tabela de verdade: as células não mostram o número (ele fica para leitores de tela, na dica ao passar o cursor e em Ver dados);
  - `GraficoDeRanking` (props: `series`, `periodos`, `rotulo`, `formatarPosicao`): Bump chart: como a posição de cada item muda ao longo dos períodos. O destaque no tom 1 (um 2º no tom 2), o restante no cinza de contexto.
  - `Funil` (props: `etapas`, `destacarMaiorPerda`, `rotulo`, `formatar`, `localidade`, `rotulos`, `className`): Funil: etapas da jornada com o valor escrito e, entre elas, quanto seguiu para a próxima. A maior perda fica marcada: a etapa logo depois dela é o ponto de atenção (tom 1) e as outras ficam no cinza de contexto. Sem a marca, todas no tom 1.
- **Funções e constantes:** `CORES_GRAFICO`, `COR_NEUTRA`, `corDoTom`, `coresPorImportancia`, `coresDasSeries`, `coresDeFoco`, `coresDeContexto`, `COR_GRADE`, `TRACO_DA_GRADE`, `LINHA_DA_AREA`, `useIdDoSvg`, `curvaMonotona`, `ESCALA_SEQUENCIAL`, `formatarNumero`, `formatarPercentual`, `soma`, `useLargura`, `marcasDoEixo`, `afastar`, `larguraTexto`, `fmtPadrao`, `arco`, `faixa`, `TOM_NEUTRO`, `TONS_DA_ESCALA`, `TOTAL_DE_TONS`
- **Onde ver:** Gráficos › Design de inteligência (`graficos#graficos-inteligencia`) · Gráficos › Escala em ordem e funil (`graficos#barras-destaque-e-funil`) · Gráficos › Barras ordenadas com link (`graficos#barras-com-link`) · e mais 12 seções (ver `catalogo.json`)

### graficos-paleta

- **Arquivo:** [src/app/components/ui/graficos-paleta.ts](src/app/components/ui/graficos-paleta.ts)
- **Quando usar:** Paleta dos gráficos deste design system (Dani Moscatelli): quantos tons existem e como os componentes os escolhem. É o único arquivo de gráficos que muda entre os design systems: graficos-inteligencia.tsx e graficos-catalogo.tsx são iguais nos dois e leem daqui. As cores ficam no theme.css (--chart-1 a --chart-7, --chart-neutral, --chart-seq-*).
- **Funções e constantes:** `TOTAL_DE_TONS`, `TOM_NEUTRO`, `tonsPorImportancia`, `tomDosOutros`, `tonsDeContexto`, `TONS_DA_ESCALA`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### heading

- **Arquivo:** [src/app/components/ui/heading.tsx](src/app/components/ui/heading.tsx)
- **Quando usar:** Heading com destaque: Padrão do hero de sites e landing pages: Plus Jakarta Sans 700, tracking apertado, entrelinha 1,1 e a expressão-chave na cor primária (`.destaque`). Escreva o destaque entre dois asteriscos: <Heading level={1}>Transforme a experiência das pessoas em **ativo estratégico** para o seu negócio.</Heading> Regras: um destaque por título, de uma a três palavras, nunca o título inteiro.
- **Componentes:**
  - `Heading` (props: `level`, `size`, `tone`, `className`, `children`)
  - `Destaque` (props: `children`, `className`): Só o destaque, para usar dentro de um título já existente.
- **Funções e constantes:** `withHighlight`
- **Onde ver:** Fundamentos › Tipografia (`colors#typography`) · Hero › Hero (`hero#hero`) · Primeiros passos (`get-started`, fora das seções) · e mais 7 seções (ver `catalogo.json`)

### hero-com-aba

- **Arquivo:** [src/app/components/ui/hero-com-aba.tsx](src/app/components/ui/hero-com-aba.tsx)
- **Quando usar:** No servidor não existe layout: useEffect lá, useLayoutEffect no navegador (a medida entra antes da pintura).
- **Componentes:**
  - `AbaSaibaMais` (props: `rotulo`, `alvo`, `raiz`, `deslocamento`, `href`, `onClick`, `className`): A aba como link (a do painel: computador, ou celular sem sobePorCima): rolagem suave até a seção, que recebe o foco.
  - `HeroComAba` (props: `rotulo`, `alvo`, `corDaAba`, `fundo`, `telaCheia`, `espiada`, `tela`, `raiz`, `deslocamento`, `topo`, `sobePorCima`, `classNamePainel`, `className`, `style`, `children`)
- **Onde ver:** Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`) · Hero › Hero (`hero#hero`)

### hover-card

- **Arquivo:** [src/app/components/ui/hover-card.tsx](src/app/components/ui/hover-card.tsx)
- **Quando usar:** Card de prévia que abre ao passar o mouse num link.
- **Componentes:**
  - `HoverCard`
  - `HoverCardTrigger`
  - `HoverCardContent` (props: `className`, `align`, `sideOffset`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### icones-complementares

- **Arquivo:** [src/app/components/ui/icones-complementares.tsx](src/app/components/ui/icones-complementares.tsx)
- **Quando usar:** Sinais simples desenhados no DS no traço da Lucide, como o ponto de exclamação sozinho (ExclamationMark).
- **Funções e constantes:** `ExclamationMark`, `nomesIconesComplementares`
- **Onde ver:** Etapas (Stepper) › Uso (`stepper#stepper-usage`) · Etapas (Stepper) › Visão geral (`stepper#stepper-demo`) · Etapas (Stepper) › Modelos (`stepper#stepper-modelos`) · e mais 1 seções (ver `catalogo.json`)

### icones-preservados

- **Arquivo:** [src/app/components/ui/icones-preservados.tsx](src/app/components/ui/icones-preservados.tsx)
- **Quando usar:** Ícones de marcas guardados como arquivo (por exemplo redes sociais).
- **Funções e constantes:** `Chrome`, `Codepen`, `Codesandbox`, `Dribbble`, `Facebook`, `Figma`, `Framer`, `Github`, `Gitlab`, `Instagram`, `Linkedin`, `Pocket`, `RailSymbol`, `Slack`, `Trello`, `Twitch`, `Twitter`, `Youtube`, `nomesIconesPreservados`
- **Onde ver:** Integração (`integration`, fora das seções)

### input

- **Arquivo:** [src/app/components/ui/input.tsx](src/app/components/ui/input.tsx)
- **Quando usar:** Input (campo de digitar). Repassa a ref (forwardRef), como o Button: funciona dentro de um Radix com asChild (PopoverTrigger, FormControl) e com react-hook-form.
- **Componentes:**
  - `Input` (props: `className`, `type`, `prefixo`, `sufixo`)
- **Onde ver:** Catálogo de componentes › Todos os componentes (`catalogo#catalogo-lista`) · Templates › Configurações (`templates#template-settings`) · Templates › Equipe (`templates#template-team`) · e mais 3 seções (ver `catalogo.json`)

### input-otp

- **Arquivo:** [src/app/components/ui/input-otp.tsx](src/app/components/ui/input-otp.tsx)
- **Quando usar:** Campo de código de verificação, uma caixa por dígito.
- **Componentes:**
  - `InputOTP` (props: `className`, `containerClassName`)
  - `InputOTPGroup` (props: `className`)
  - `InputOTPSlot` (props: `index`, `className`)
  - `InputOTPSeparator`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### item-marcavel

- **Arquivo:** [src/app/components/ui/item-marcavel.tsx](src/app/components/ui/item-marcavel.tsx)
- **Quando usar:** Item marcável (igual nos dois DS): uma etapa de checklist que a própria pessoa marca como feita. Por exemplo, as etapas de um plano de divulgação. O ItemDeChecklist do painel é outra coisa: um link que leva a uma tela, com o estado calculado pelo sistema (em dia ou precisa de atenção). - ListaMarcavel: a lista (<ol>), com 8 px entre os itens.
- **Componentes:**
  - `ListaMarcavel` (props: `className`)
  - `ItemMarcavel` (props: `titulo`, `marcado`, `onMarcadoChange`, `etiqueta`, `descricao`, `indicador`, `prefixoParaLeitores`, `desabilitado`, `id`, `className`)
- **Onde ver:** Campos › Item marcável (`campos#item-marcavel`)

### label

- **Arquivo:** [src/app/components/ui/label.tsx](src/app/components/ui/label.tsx)
- **Quando usar:** Label. `obrigatorio` põe o asterisco logo depois do texto, na mesma linha e quebrando junto com ele: o Label é flex (para a caixa de marcar ao lado do texto), e um asterisco solto virava outro item e ia para a ponta direita num rótulo longo. O asterisco fica preso à última palavra (espaço que não quebra), nunca sozinho na linha de baixo. É só visual (aria-hidden); o campo leva required ou aria-required.
- **Componentes:**
  - `Label` (props: `className`, `obrigatorio`, `children`)
- **Onde ver:** Campos › Campo e máscaras (`campos#campos-campo`) · Campos › Prefixo, sufixo e desabilitado (`campos#campo-com-prefixo`) · Templates › Configurações (`templates#template-settings`) · e mais 8 seções (ver `catalogo.json`)

### ligar-carrossel-de-depoimentos

- **Arquivo:** [src/app/components/ui/ligar-carrossel-de-depoimentos.ts](src/app/components/ui/ligar-carrossel-de-depoimentos.ts)
- **Quando usar:** ligarCarrosselDeDepoimentos: liga as setas do carrossel de depoimentos (classes .ds-carrossel-depoimentos do theme.css). Para páginas de HTML puro; o componente CarrosselDeDepoimentos (React) usa a mesma função. Cada seta anda um card (rolagem suave; na hora com "menos movimento") e fica desabilitada no começo ou no fim. Recebe a raiz onde procurar (padrão: o documento) ou o próprio carrossel;
- **Funções e constantes:** `ligarCarrosselDeDepoimentos`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### ligar-luz-do-cursor

- **Arquivo:** [src/app/components/ui/ligar-luz-do-cursor.ts](src/app/components/ui/ligar-luz-do-cursor.ts)
- **Quando usar:** ligarLuzDoCursor (a luz que segue o cursor, em páginas de HTML puro): O pequeno script da luz que segue o cursor (30/11/2026, card com luz). O desenho fica todo no CSS (theme.css, bloco "@ds-css-puro:card-com-luz": classes .ds-com-luz e .ds-luz-cursor); este arquivo só conta ao card onde o mouse está, pelas variáveis --ds-luz-x e --ds-luz-y.
- **Funções e constantes:** `podeSeguirOCursor`, `moverLuzDoCursor`, `aoMoverOCursor`, `ligarLuzDoCursor`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### linha-de-lista

- **Arquivo:** [src/app/components/ui/linha-de-lista.tsx](src/app/components/ui/linha-de-lista.tsx)
- **Quando usar:** Linha de lista: início (caixa de seleção, avatar, ícone), conteúdo (título e descrição) e fim (tags, status, ações).
- **Componentes:**
  - `LinhaDeLista` (props: `as`, `inicio`, `titulo`, `descricao`, `linhasDaDescricao`, `fim`, `quebraAcoes`, `alinharAcoesAbaixo`, `alinhar`, `interativa`, `selecionada`, `className`, `children`)
- **Onde ver:** Exibição de dados › Tabela (`data#table`) · Templates › Painel (`templates#template-painel`) · Templates › Dashboard (`templates#template-dashboard`) · e mais 8 seções (ver `catalogo.json`)

### link-de-rede-social

- **Arquivo:** [src/app/components/ui/link-de-rede-social.tsx](src/app/components/ui/link-de-rede-social.tsx)
- **Quando usar:** LinkDeRedeSocial e GrupoDeRedesSociais (links de redes sociais): A pílula branca de "Me siga nas redes sociais" de sites e landing pages: o ícone da rede na cor oficial da marca, o texto em --foreground e a sombra suave (--shadow-suave). É um link: abre o perfil da rede.
- **Componentes:**
  - `IconeDeRedeSocial` (props: `rede`, `className`): O ícone da marca (aria-hidden), na cor oficial quando dentro de .ds-link-rede-social--<rede>.
  - `LinkDeRedeSocial` (props: `rede`, `href`, `children`, `tamanho`, `novaAba`, `className`, `target`, `rel`)
  - `GrupoDeRedesSociais` (props: `alinhamento`, `className`, `children`): Lista dos links: cada LinkDeRedeSocial vira um item; centralizados e quebrando em linhas, 12 px entre eles.
- **Funções e constantes:** `redesSociais`, `nomeDaRede`, `svgDaRedeSocial`, `htmlDoLinkDeRedeSocial`
- **Onde ver:** Seções do site › Links de redes sociais (`secoes-site#secoes-redes-sociais`) · Seções do site › Card de rede social (`secoes-site#secoes-card-rede-social`)

### link-saiba-mais

- **Arquivo:** [src/app/components/ui/link-saiba-mais.tsx](src/app/components/ui/link-saiba-mais.tsx)
- **Quando usar:** LinkSaibaMais (alça "Saiba mais" do hero): O link que convida a rolar até a próxima seção, centralizado na base do hero de sites e landing pages: texto e a seta num círculo que desce e sobe devagar. Com `direcao="direita"`, vira um link de continuação no fim de um bloco ("Saiba mais →").
- **Componentes:**
  - `LinkSaibaMais` (props: `children`, `direcao`, `sobreEscuro`, `comoLink`, `className`)
- **Onde ver:** Seções do site › Saiba mais e texto longo (`secoes-site#secoes-saiba-prosa`)

### links

- **Arquivo:** [src/app/components/ui/links.tsx](src/app/components/ui/links.tsx)
- **Quando usar:** Links de texto do site e do painel (um sinal = um sentido: o mesmo desenho para o mesmo tipo de link). - LinkDeTexto: link dentro de uma frase ou numa linha de dados (site, e-mail, Instagram). --primary-text, sublinhado, seminegrito. `externo` abre em outra aba, mostra o ícone de saída e avisa os leitores de tela.
- **Componentes:**
  - `LinkDeTexto` (props: `href`, `comoLink`, `externo`, `forte`, `className`, `children`)
  - `LinkDeVoltar` (props: `href`, `comoLink`, `className`, `children`)
  - `LinkPularConteudo` (props: `href`, `children`, `className`)
- **Onde ver:** Molduras e estados › Links de texto e pular para o conteúdo (`molduras#molduras-links`)

### lista-de-passos

- **Arquivo:** [src/app/components/ui/lista-de-passos.tsx](src/app/components/ui/lista-de-passos.tsx)
- **Quando usar:** Lista de passos (igual nos dois DS): instruções numeradas de cima para baixo, com qualquer conteúdo em cada passo (texto, botões, um código, um controle segmentado). Por exemplo, os passos para configurar um serviço.
- **Componentes:**
  - `NumeroDoPasso` (props: `n`, `tamanho`, `feito`, `className`): Círculo numerado de destaque. É decorativo (aria-hidden): diga o número em texto perto dele, se ele importar.
  - `PassoDaLista` (props: `titulo`, `children`, `numero`, `feito`, `nivel`, `rotuloDoPasso`, `textoFeito`, `className`)
  - `ListaDePassos` (props: `inicio`, `className`, `children`)
- **Onde ver:** Linha do tempo › Lista de passos (`timeline#lista-de-passos`)

### lista-de-pilares

- **Arquivo:** [src/app/components/ui/lista-de-pilares.tsx](src/app/components/ui/lista-de-pilares.tsx)
- **Quando usar:** ListaDePilares (3 a 5 ideias com ícone, em sequência): Passos em sequência com animação (por exemplo, os passos de "Como funciona a parceria"): cada passo tem o ícone num círculo só com contorno, título e uma frase; entre os passos, uma linha fina com um nó no meio e uma luz que percorre a linha. Quando a luz passa, o círculo acende por fora, com o mesmo halo rosa do nó, e depois apaga;
- **Componentes:**
  - `ListaDePilares` (props: `pilares`, `rotulo`, `ordenada`, `linha`, `animar`, `tamanho`, `nivel`, `className`)
- **Onde ver:** Seções do site › Pilares (`secoes-site#secoes-pilares`)

### logo

- **Arquivo:** [src/app/components/ui/logo.tsx](src/app/components/ui/logo.tsx)
- **Componentes:**
  - `Logo` (props: `variante`, `superficie`, `rotulo`, `corDoSimbolo`, `href`, `comoLink`, `className`)
- **Onde ver:** Molduras e estados › Componente do logo (`molduras#molduras-logo`) · Seções do site › Faixa de logos (`secoes-site#secoes-logos`) · Molduras e estados › Moldura de conta (`molduras#molduras-conta`) · e mais 1 seções (ver `catalogo.json`)

### lucide-catalogo

- **Arquivo:** [src/app/components/ui/lucide-catalogo.ts](src/app/components/ui/lucide-catalogo.ts)
- **Quando usar:** Catálogo da biblioteca Lucide (lucide-react 1.70.0): 2029 ícones nas categorias oficiais da Lucide (lucide.dev). Cada ícone aparece na sua primeira categoria. Gerado a partir de lucide.dev/api/categories.
- **Funções e constantes:** `versaoLucide`, `categoriasLucide`
- **Onde ver:** Ícones › Biblioteca (`icons#icon-library`)

### luz-do-cursor

- **Arquivo:** [src/app/components/ui/luz-do-cursor.tsx](src/app/components/ui/luz-do-cursor.tsx)
- **Quando usar:** LuzDoCursor (a luz suave que segue o cursor dentro de um card): Padrão dos dois DS, no claro e no escuro: no hover, um brilho suave na cor da marca acompanha o mouse por dentro do card e o contorno acende de leve. Tema claro: --primary a 8% sobre o card branco; tema escuro: --primary a 22%. Contorno: --primary-text a 35%. É a mesma luz do CardDeFrente, para qualquer outro card usar.
- **Componentes:**
  - `LuzDoCursor` (props: `className`)
- **Funções e constantes:** `useLuzDoCursor`
- **Onde ver:** Padrões do site › Card com luz (`site#site-frentes`)

### luzes-difusas

- **Arquivo:** [src/app/components/ui/luzes-difusas.tsx](src/app/components/ui/luzes-difusas.tsx)
- **Quando usar:** Luzes difusas (tema escuro). Trazido do FindLook Design System, mesmo nome e mesma API, com as cores deste DS (primária, violeta e crimson-600). Em sites e landing pages: os círculos de luz atrás da foto de um hero e de um card de destaque.
- **Componentes:**
  - `LuzesDifusas` (props: `variante`, `dissolver`, `className`)
- **Onde ver:** Seções do site › Cartão flutuante e luzes (`secoes-site#secoes-flutuantes`)

### mais-acoes

- **Arquivo:** [src/app/components/ui/mais-acoes.tsx](src/app/components/ui/mais-acoes.tsx)
- **Quando usar:** Mais ações (BotaoMaisAcoes e JanelaDeAcoes): as ações complementares de uma página ou de uma área grande, numa janela no estilo da busca do DS (Dialog + Command). O mesmo componente e a mesma API nos dois design systems.
- **Componentes:**
  - `JanelaDeAcoes` (props: `aberta`, `onAbertaChange`, `acoes`, `titulo`, `descricao`, `componenteDeLink`, `gatilho`, `textos`)
  - `BotaoMaisAcoes` (props: `acoes`, `rotulo`, `forma`, `titulo`, `descricao`, `componenteDeLink`, `desabilitado`, `textos`, `className`)
- **Onde ver:** Botões › Mais ações (`buttons#mais-acoes`)

### menu-da-conta

- **Arquivo:** [src/app/components/ui/menu-da-conta.tsx](src/app/components/ui/menu-da-conta.tsx)
- **Quando usar:** MenuDaConta, CabecalhoDaConta, ItemDaConta e SeparadorDaConta (menu do perfil no cabeçalho)
- **Componentes:**
  - `MenuDaConta` (props: `nome`, `email`, `detalhe`, `foto`, `papel`, `rotuloDoGatilho`, `classeDoGatilho`, `gatilho`, `aberto`, `onAbertoChange`, `align`, `className`, `children`, `onCloseAutoFocus`, `onPointerDown`, `onPointerDownOutside`, `onKeyDown`)
  - `CabecalhoDaConta` (props: `nome`, `email`, `detalhe`, `className`): Nome e e-mail no topo do menu, num cabeçalho cinza claro (--muted): texto simples, nunca link (anula também os links que o Safari do iPhone cria).
  - `ItemDaConta` (props: `icone`, `asChild`, `children`, `className`): Uma ação da conta. Com asChild, o ícone entra dentro do link filho (ex.: o link do roteador do produto).
  - `SeparadorDaConta` (props: `className`): Separa grupos de ações por espaço (8 px), sem linha: o leitor de tela continua ouvindo o separador.
- **Onde ver:** Overlays › 6. Tooltip do menu da conta (`overlays#tooltip-menu-da-conta`) · Header global › Menu da conta (`header-global#menu-da-conta`) · Overlays › Tooltips (`overlays#tooltips`) · e mais 3 seções (ver `catalogo.json`)

### menu-de-ancoras

- **Arquivo:** [src/app/components/ui/menu-de-ancoras.tsx](src/app/components/ui/menu-de-ancoras.tsx)
- **Quando usar:** MenuDeAncoras (menu da página, com a seção em leitura marcada): Os links para as seções de uma página longa (landing, página de apresentação). Conforme a pessoa rola, o item da seção em leitura fica marcado: rosa de selecionado (--primary-suave), borda na cor da marca e aria-current="true" (nunca só cor).
- **Componentes:**
  - `MenuDeAncoras` (props: `itens`, `rotulo`, `orientacao`, `noCelular`, `fixo`, `deslocamento`, `raiz`, `tela`, `aoMudar`, `className`, `style`)
- **Funções e constantes:** `alturaDoCabecalho`, `alturaDoMenuFixo`, `resolverDeslocamento`, `rolarAte`, `useSecaoAtiva`
- **Onde ver:** Navegação de landing page › Menu de âncoras (`navegacao-landing#nav-menu-ancoras`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`)

### menubar

- **Arquivo:** [src/app/components/ui/menubar.tsx](src/app/components/ui/menubar.tsx)
- **Quando usar:** Barra de menus horizontal, como em programas de computador.
- **Componentes:**
  - `Menubar` (props: `className`)
  - `MenubarMenu`
  - `MenubarGroup`
  - `MenubarPortal`
  - `MenubarRadioGroup`
  - `MenubarTrigger` (props: `className`)
  - `MenubarContent` (props: `className`, `align`, `alignOffset`, `sideOffset`)
  - `MenubarItem` (props: `className`, `inset`, `variant`)
  - `MenubarCheckboxItem` (props: `className`, `children`, `checked`)
  - `MenubarRadioItem` (props: `className`, `children`)
  - `MenubarLabel` (props: `className`, `inset`)
  - `MenubarSeparator` (props: `className`)
  - `MenubarShortcut` (props: `className`)
  - `MenubarSub`
  - `MenubarSubTrigger` (props: `className`, `inset`, `children`)
  - `MenubarSubContent` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### moldura-de-conta

- **Arquivo:** [src/app/components/ui/moldura-de-conta.tsx](src/app/components/ui/moldura-de-conta.tsx)
- **Quando usar:** MolduraDeConta (telas de acesso): A moldura das telas de conta: entrar, criar ou definir senha, esqueci a senha, link expirado, sem acesso. Página inteira no fundo da página: o logo oficial centralizado no topo, fora do card (link para o início), e embaixo um card estreito com a etiqueta opcional ("Área restrita"), o título, uma frase de apoio, o formulário (children) e um rodapé opcional (links como "Ainda não tem …
- **Componentes:**
  - `MolduraDeConta` (props: `titulo`, `descricao`, `selo`, `logo`, `inicioHref`, `rotuloInicio`, `rodape`, `telaCheia`, `lateral`, `comoLink`, `children`, `className`)
- **Onde ver:** Molduras e estados › Moldura de conta (`molduras#molduras-conta`) · Templates › Autenticação (`templates#template-auth`)

### navigation-menu

- **Arquivo:** [src/app/components/ui/navigation-menu.tsx](src/app/components/ui/navigation-menu.tsx)
- **Quando usar:** Navegação de site com submenus.
- **Componentes:**
  - `NavigationMenu` (props: `className`, `children`, `viewport`)
  - `NavigationMenuList` (props: `className`)
  - `NavigationMenuItem` (props: `className`)
  - `NavigationMenuTrigger` (props: `className`, `children`)
  - `NavigationMenuContent` (props: `className`)
  - `NavigationMenuViewport` (props: `className`)
  - `NavigationMenuLink` (props: `className`)
  - `NavigationMenuIndicator` (props: `className`)
- **Funções e constantes:** `navigationMenuTriggerStyle`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### nota

- **Arquivo:** [src/app/components/ui/nota.tsx](src/app/components/ui/nota.tsx)
- **Quando usar:** Nota: Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, uma observação, um "Para quem" num card. Não é um alerta nem um aviso temporário: não conta um acontecimento nem um estado (sucesso, aviso, erro) e não some. Por isso não usa as cores de estado. - Card branco (--card) com cantos --radius-lg. - Três partes: ícone, termo em destaque e descrição.
- **Componentes:**
  - `Nota` (props: `tipo`, `rotulo`, `icone`, `borda`, `className`, `children`)
- **Onde ver:** Feedback › Nota (`feedback#nota`) · Feedback › Alertas (`feedback#alerts`) · Feedback › Mensagem do alerta (`feedback#titulo-e-descricao`) · e mais 2 seções (ver `catalogo.json`)

### pagination

- **Arquivo:** [src/app/components/ui/pagination.tsx](src/app/components/ui/pagination.tsx)
- **Quando usar:** Navegação entre páginas, com a ativa na cor primária.
- **Componentes:**
  - `Pagination` (props: `className`)
  - `PaginationContent` (props: `className`): Lista de páginas: fica sempre numa linha só (nunca deixa a seta sozinha na linha de baixo). No celular, mostre menos páginas: a primeira, a atual com as vizinhas e a última, com reticências no meio (regra do DS).
  - `PaginationItem`
  - `PaginationLink` (props: `className`, `isActive`, `size`)
  - `PaginationPrevious` (props: `className`)
  - `PaginationNext` (props: `className`)
  - `PaginationEllipsis` (props: `className`)
- **Onde ver:** Overlays › Paginação (`overlays#pagination`) · Exibição de dados › Tabela (`data#table`) · Templates › Equipe (`templates#template-team`)

### painel-cabecalho

- **Arquivo:** [src/app/components/ui/painel-cabecalho.tsx](src/app/components/ui/painel-cabecalho.tsx)
- **Quando usar:** Cabeçalho da página (CabecalhoDaPagina): o cabeçalho único das telas administrativas, o mesmo componente e a mesma API nos dois design systems; só os tokens mudam. Todo cabeçalho tem pré-título, título e descrição; a trilha, as ações e as abas, quando não existem, saem sem deixar espaço vazio. Fica fora de qualquer card, direto no fundo da página; o conteúdo vem embaixo.
- **Componentes:**
  - `CabecalhoDaPagina` (props: `titulo`, `nomeDaPagina`, `subtitulo`, `ilustracao`, `fundo`, `preTitulo`, `saudacao`, `descricao`, `trilha`, `acaoPrincipal`, `acaoSecundaria`, `maisAcoes`, `acoes`, `abas`, `componenteDeLink`, `barraNoCelular`, `modo`, `nivel`, `idDoTitulo`, `textos`, `className`): CabecalhoDaPagina: a abertura das telas do painel. Trilha na primeira linha, pré-título com as ações à direita, título, descrição e abas sublinhadas; no celular e no tablet, "voltar" e a barra de ações no pé da tela.
  - `AbasDaPagina` (props: `abas`, `valor`, `onChange`, `rotulo`, `idBase`, `componenteDeLink`, `className`): AbasDaPagina: as abas sublinhadas do cabeçalho da página, com o mesmo desenho da TabsList estilo="sublinhado" (as classes abasSublinhadas de tabs.tsx).
- **Onde ver:** Cabeçalho interno › Cabeçalho da página (`cabecalho-interno#cabecalho-pagina`) · Feedback › Abas (`feedback#tabs`) · Header global › Header global (`header-global#header-global`) · e mais 9 seções (ver `catalogo.json`)

### painel-dados

- **Arquivo:** [src/app/components/ui/painel-dados.tsx](src/app/components/ui/painel-dados.tsx)
- **Quando usar:** Dados do painel: ícone com base, card de indicador (KPI), card com cabeçalho de ícone, divisor suave e link "ver tudo"; também os cards de resumo, de nível e de informação, o anel de progresso e a lista de condições (com os tons da regra de três estados). Trazidos do FindLook Design System (ui/painel-dados.tsx) com as cores deste DS. Os cards são o Card do DS (só borda, sem sombra parada, cantos do Card).
- **Componentes:**
  - `IconeComBase` (props: `tom`, `tamanho`, `redonda`, `children`, `className`)
  - `Variacao` (props: `valor`, `comparacao`, `className`): Variação (seta + texto; nunca só cor)
  - `Explicacao` (props: `termo`, `children`): Explicação acessível (toque, teclado e mouse): a Dica longa do DS
  - `CardIndicador` (props: `icone`, `valor`, `semValor`, `rodape`, `total`, `rotulo`, `formato`, `formatar`, `apoio`, `variacao`, `comparacao`, `explicacao`, `selo`, `acao`, `tom`, `href`, `as`, `compacto`, `soNumeroNoCelular`, `className`): Card de indicador: rótulo em cima à esquerda, ícone com base no canto superior direito e, logo abaixo, o número grande. A linha do rótulo tem a altura de duas linhas de texto (a do ícone), então numa linha de cards os números ficam …
  - `DivisorSuave` (props: `className`, `orientacao`): Linha de 1 px que some nas laterais: degradê transparente → --border-strong → transparente, com o esmaecimento nos últimos ~18% de cada lado. Separa partes de um card sem fechar uma caixa.
  - `CardComCabecalho` (props: `icone`, `titulo`, `descricao`, `acao`, `tom`, `cabecalho`, `fundo`, `iconeGrande`, `rodape`, `nivel`, `sangria`, `idDoTitulo`, `children`, `className`)
  - `CardDeResumo` (props: `partes`, `destaque`, `className`): Card de resumo: duas ou três partes lado a lado, separadas por divisores (ex.: a classificação atual e o que já foi conquistado), e um destaque opcional à direita, em base rosa clara (ex.: o próximo objetivo ou uma tendência).
  - `CardDeNivel` (props: `icone`, `titulo`, `subtitulo`, `itens`, `situacao`, `atual`, `href`, `onClick`, `rotulos`, `className`): Um nível de um programa (ex.: de vantagens): ícone, nome e requisito à esquerda; a lista de itens no meio (com check quando liberado, círculo vazio quando não); e a situação à direita (ex.: "Conquistadas 3 de 3" ou "A conquistar").
  - `AnelDeProgresso` (props: `valor`, `total`, `rotulo`, `tamanho`, `className`): Anel de progresso genérico: quantos de um total já foram cumpridos (ex.: "1 de 4 requisitos cumpridos"), na cor da marca, com o número no centro. Sem as faixas fixas do AnelDePontuacao.
  - `ListaDeCondicoes` (props: `itens`, `rotulos`, `className`): Condições lado a lado, em cartões brancos de mesma largura, cada uma marcada como cumprida (check verde) ou não (relógio cinza). Em telas estreitas, uma embaixo da outra. Os textos e os prefixos lidos pelos leitores de tela vêm do produto.
  - `CardDeInformacao` (props: `icone`, `rotulo`, `valor`, `texto`, `tom`, `className`): Uma informação só, em destaque, com o ícone à esquerda (ex.: "Próxima avaliação · 1 de dezembro"). O card não se toca: ícone informativo; tom="desabilitado" para uma informação indisponível.
  - `LinkVerTudo` (props: `children`, `href`, `rotulo`, `onClick`, `tom`, `icone`, `as`, `className`)
- **Funções e constantes:** `resolverTomDoIcone`, `tomSemClique`, `formatarNumero`, `formatarVariacao`
- **Onde ver:** Templates › Ícone com base (`templates#template-icone-com-base`) · Overlays › 2. Dica longa (`overlays#tooltip-longa`) · Templates › Painel (`templates#template-painel`) · e mais 10 seções (ver `catalogo.json`)

### painel-shell

- **Arquivo:** [src/app/components/ui/painel-shell.tsx](src/app/components/ui/painel-shell.tsx)
- **Quando usar:** Casca do painel (área administrativa, painéis de produto): a moldura padrão do site do design system e de áreas administrativas, trazida do FindLook Design System (ui/painel-shell.tsx) com as cores deste DS. BarraSuperiorDoPainel branca de ponta a ponta no alto (logo à esquerda;
- **Componentes:**
  - `MenuLateralProvider` (props: `children`, `chave`, `padrao`, `recolhido`, `onRecolhidoChange`)
  - `MenuLateral` (props: `midia`, `grudarAbaixoDe`, `className`, `style`, `children`): Coluna do menu lateral fixo (telas largas). Muda de largura entre 240 px e 64 px com os tokens de movimento; com "menos movimento", a troca é instantânea.
  - `NavDoMenu` (props: `className`): <nav> do menu lateral, com o id que o BotaoRecolherMenu controla e a rolagem própria.
  - `DivisorDoMenu` (props: `className`): Linha fina entre grupos do menu.
  - `ContadorDoPainel` (props: `valor`, `rotulo`, `anel`, `className`): Contador redondo do painel: fundo vermelho e número branco em negrito, números tabulares. Círculo de 20 px com um algarismo; com dois ou mais, vira pílula com as pontas redondas (largura mínima de 20 px, nunca um oval alto).
  - `BotaoRecolherMenu` (props: `className`, `onClick`, `rotulo`, `rotuloRecolher`, `rotuloExpandir`)
  - `TopoDoMenu` (props: `className`, `children`): Topo do menu lateral (como no site do DS): o botão "≡ Menu", centralizado quando recolhido.
  - `BarraSuperiorDoPainel` (props: `className`, `children`): Faixa branca de ponta a ponta no alto do painel, acima do menu lateral, com linha fina embaixo. O logo fica à esquerda; busca e notificações à direita; o perfil (GatilhoDaConta) sempre na ponta direita.
  - `AvatarPainel` (props: `nome`, `foto`, `className`): Avatar do painel (Avatar do DS, 36 px): foto, ou as iniciais na base rosa clara com texto --primary-text.
  - `ItemDoMenu` (props: `icone`, `ativo`, `contador`, `rotuloContador`, `as`, `className`, `children`)
  - `GrupoDoMenu` (props: `titulo`, `children`, `className`, `expansivel`, `icone`, `padraoAberto`, `aberto`, `onAbertoChange`, `contador`, `rotuloContador`, `ativo`)
  - `CardDeAjuda` (props: `titulo`, `texto`, `href`, `className`): Card de ajuda (rodapé do menu)
  - `CampoDeBuscaGlobal` (props: `placeholder`, `atalho`, `onAbrir`, `className`): Barra superior: busca, sino e conta
  - `BotaoDeNotificacoes` (props: `naoLidas`, `indicador`, `className`): Sino de notificações (botão redondo de 44 px, o alvo de toque mínimo). Com não lidas, o ContadorDoPainel fica acima e à direita do sino, encostado no canto superior direito do ícone e cobrindo só uma ponta dele (cerca de 12% do desenho), …
  - `GatilhoDaConta` (props: `nome`, `papel`, `foto`, `rotulo`, `className`)
- **Funções e constantes:** `LARGURA_EXPANDIDO`, `LARGURA_RECOLHIDO`, `useMenuLateral`, `useMenuRecolhido`, `textoDoContador`, `iniciais`
- **Onde ver:** Menu lateral › Menu lateral (`menu-lateral#menu-lateral`) · Menu lateral › Barra superior e menu lateral (`menu-lateral#casca-do-painel`) · Rótulos › Contadores (Badge) (`badges#badge-contador`) · e mais 6 seções (ver `catalogo.json`)

### parallax

- **Arquivo:** [src/app/components/ui/parallax.tsx](src/app/components/ui/parallax.tsx)
- **Quando usar:** Parallax (fundo que anda mais devagar que o conteúdo): Um bloco (faixa de foto, hero, seção de destaque) cuja camada de fundo desliza mais devagar que a página, dando profundidade. Só a camada de fundo se move, nunca o texto nem os botões, e o movimento é pequeno.
- **Componentes:**
  - `Parallax` (props: `imagem`, `posicaoImagem`, `fundo`, `velocidade`, `desligarNoToque`, `raiz`, `className`, `style`, `children`)
- **Onde ver:** Navegação de landing page › Parallax (`navegacao-landing#nav-parallax`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`)

### partner-card

- **Arquivo:** [src/app/components/ui/partner-card.tsx](src/app/components/ui/partner-card.tsx)
- **Quando usar:** PartnerCard (card de convite ao parceiro): Card que convida ao cadastro: selo, título com destaque, texto curto, ação principal (no horizontal, o visual fica à esquerda, como a mídia do Card, e as ações na ponta direita) e link secundário opcional. Vertical ou horizontal; tamanhos p, m e g. Sem orientation, segue a GradeDeCards: horizontal quando a grade virou lista.
- **Componentes:**
  - `PartnerCard` (props: `orientation`, `size`, `eyebrow`, `title`, `description`, `cta`, `secondary`, `visual`, `surface`, `className`)
- **Onde ver:** Cards › Arquitetura de informação (`cards#card-ia`) · Cards › Card de convite ao parceiro (`cards#card-partner`)

### password-field

- **Arquivo:** [src/app/components/ui/password-field.tsx](src/app/components/ui/password-field.tsx)
- **Quando usar:** Campo de senha com confirmação (PasswordField / PasswordConfirm): - Exibir/ocultar senha em cada campo (botão com aria-pressed e rótulo). - Força da senha em 4 barras + rótulo em texto (Fraca, Razoável, Boa, Forte), calculada pelos requisitos atendidos. - Dica de preenchimento: requisito ainda não atendido tem um ponto neutro (como o de uma lista) e texto cinza;
- **Componentes:**
  - `PasswordInput` (props: `label`, `value`, `onValueChange`, `textos`, `invalido`, `describedBy`, `id`, `className`): Um campo de senha com o botão de exibir/ocultar.
  - `PasswordConfirm` (props: `senha`, `confirmacao`, `onSenhaChange`, `onConfirmacaoChange`, `regras`, `textos`, `semConfirmacao`, `erroSenha`, `erroConfirmacao`, `idSenha`, `idConfirmacao`, `disabled`, `className`): Senha + confirmação, com força da senha, dicas com check e verificação de coincidência.
- **Funções e constantes:** `regrasPadrao`, `textosPadrao`, `forcaDaSenha`
- **Onde ver:** Botões › Botão suave (`buttons#botao-suave`) · Molduras e estados › Moldura de conta (`molduras#molduras-conta`)

### pilula-de-acao

- **Arquivo:** [src/app/components/ui/pilula-de-acao.tsx](src/app/components/ui/pilula-de-acao.tsx)
- **Quando usar:** PilulaDeAcao (pílula de ação flutuante): Botão em pílula, na primária, fixo ao lado do botão do WhatsApp, com a ação principal da página: por exemplo, "Quero ser parceiro" ou "Cadastrar empresa" numa landing page.
- **Componentes:**
  - `PilulaDeAcao` (props: `rotulo`, `href`, `onClick`, `icone`, `iconeAntes`, `visivel`, `mostrarApos`, `esconderCom`, `sempreAte`, `raiz`, `layout`, `faixa`, `fixo`, `className`)
- **Onde ver:** Padrões do site › Elementos flutuantes (`site#site-flutuantes`)

### pilula-de-destaque

- **Arquivo:** [src/app/components/ui/pilula-de-destaque.tsx](src/app/components/ui/pilula-de-destaque.tsx)
- **Quando usar:** PilulaDeDestaque e GrupoDePilulasDeDestaque (destaques que não são clicáveis): Os destaques curtos de uma seção de depoimentos ("35 recomendações", "Excelência e compromisso", "Líderes, clientes & pares"): pílula de fundo cinza bem claro, borda fina, texto em --foreground e um ícone Lucide de 18 px no vermelho do texto da marca (--primary-text), o mesmo tamanho em todas.
- **Componentes:**
  - `PilulaDeDestaque` (props: `icone`, `className`, `children`)
  - `GrupoDePilulasDeDestaque` (props: `alinhamento`, `className`): A lista das pílulas (<ul>); os filhos são PilulaDeDestaque. Dê um aria-label quando não houver título perto.
- **Funções e constantes:** `htmlDaPilulaDeDestaque`
- **Onde ver:** Rótulos › Pílula de destaque (`badges#pilula-de-destaque-tipo`) · Seções do site › Pílulas de destaque (`secoes-site#secoes-pilulas-destaque`) · Rótulos › (`badges#badges`) · e mais 1 seções (ver `catalogo.json`)

### popover

- **Arquivo:** [src/app/components/ui/popover.tsx](src/app/components/ui/popover.tsx)
- **Quando usar:** Painel flutuante preso a um botão.
- **Componentes:**
  - `Popover`
  - `PopoverTrigger`
  - `PopoverContent` (props: `className`, `align`, `sideOffset`, `collisionPadding`)
  - `PopoverAnchor`
- **Onde ver:** Overlays › Diálogos (`overlays#dialogs`)

### progress

- **Arquivo:** [src/app/components/ui/progress.tsx](src/app/components/ui/progress.tsx)
- **Quando usar:** Barra de progresso.
- **Componentes:**
  - `Progress` (props: `className`, `value`)
- **Onde ver:** Janelas e folhas (`sobreposicoes`, fora das seções)

### progresso-de-leitura

- **Arquivo:** [src/app/components/ui/progresso-de-leitura.tsx](src/app/components/ui/progresso-de-leitura.tsx)
- **Quando usar:** ProgressoDeLeitura (barra de leitura no topo): Uma barra fina (4 px) no topo da tela, na cor da marca, que enche da esquerda para a direita conforme a pessoa rola a página ou um texto longo (artigo, termos). É só um sinal visual: fica fora da leitura de tela (aria-hidden).
- **Componentes:**
  - `ProgressoDeLeitura` (props: `alvo`, `raiz`, `posicao`, `topo`, `className`)
- **Onde ver:** Navegação de landing page › Progresso de leitura (`navegacao-landing#nav-progresso`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`)

### prosa

- **Arquivo:** [src/app/components/ui/prosa.tsx](src/app/components/ui/prosa.tsx)
- **Quando usar:** Prosa (texto longo: Termos de uso, Política de privacidade, páginas de ajuda): mesma API nos dois DS (FindLook e Dani Moscatelli). Aplica a tipografia do DS a um texto corrido em HTML simples (h1, h2, h3, p, ul, ol, a, strong, blockquote, table, hr), sem classes em cada elemento.
- **Componentes:**
  - `Prosa` (props: `tamanho`, `html`, `className`, `children`)
- **Onde ver:** Seções do site › Saiba mais e texto longo (`secoes-site#secoes-saiba-prosa`) · Princípios de design (`principles`, fora das seções)

### quadro

- **Arquivo:** [src/app/components/ui/quadro.tsx](src/app/components/ui/quadro.tsx)
- **Quando usar:** Quadro (colunas de etapas com cartões, estilo kanban). O mesmo arquivo nos dois DS (FindLook e Dani Moscatelli), com dois jeitos de usar e as mesmas props:
- **Componentes:**
  - `Quadro` (props: `colunas`, `rotulo`, `textos`, `className`, `itens`, `chave`)
- **Onde ver:** Peças da área administrativa › Quadro (`pecas-admin#admin-quadro`) · Peças da área administrativa › Quadro com link esticado (`pecas-admin#quadro-link-esticado`)

### radio-group

- **Arquivo:** [src/app/components/ui/radio-group.tsx](src/app/components/ui/radio-group.tsx)
- **Quando usar:** Escolha única entre poucas opções.
- **Componentes:**
  - `RadioGroup` (props: `className`)
  - `RadioGroupItem` (props: `className`): Opção de rádio: desenho de 20 px; no toque, área clicável de 44 × 44 px em volta, sem mudar o desenho.
  - `OpcaoDeRadio` (props: `valor`, `titulo`, `descricao`, `id`, `desabilitado`, `invalido`, `className`): Opção de rádio com título e descrição (lista de opções simples): o rádio à esquerda, o título em seminegrito na linha do rádio e a descrição embaixo, em cinza; sem borda e sem cartão.
- **Onde ver:** Botões › Botão suave (`buttons#botao-suave`) · Campos › Lista de opções (`campos#campos-lista-opcoes`)

### recorte-de-foto

- **Arquivo:** [src/app/components/ui/recorte-de-foto.tsx](src/app/components/ui/recorte-de-foto.tsx)
- **Quando usar:** RecorteDeFoto (enviar uma foto e enquadrar: quadrado ou redondo): Para uma foto de perfil ou de galeria: a pessoa escolhe a foto, arrasta para enquadrar o rosto, ajusta o zoom, vê a prévia e usa a foto. O recorte é feito no próprio aparelho, num canvas (sem biblioteca), e sai como um arquivo (Blob) do tamanho pedido, o que também tira os dados escondidos da foto, como a localização.
- **Componentes:**
  - `RecorteDeFoto` (props: `onRecortar`, `onCancelar`, `forma`, `tamanhoDeSaida`, `tipo`, `qualidade`, `tamanhoMaximoMb`, `minimoPx`, `formatos`, `zoomMaximo`, `textos`, `className`)
- **Onde ver:** Upload › Recorte de foto (`upload#recorte-de-foto`) · Upload › Área de soltar (`upload#upload-dropzone`)

### resizable

- **Arquivo:** [src/app/components/ui/resizable.tsx](src/app/components/ui/resizable.tsx)
- **Quando usar:** Painéis com alça para redimensionar.
- **Componentes:**
  - `ResizablePanelGroup` (props: `className`)
  - `ResizablePanel`
  - `ResizableHandle` (props: `withHandle`, `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### rodape-site

- **Arquivo:** [src/app/components/ui/rodape-site.tsx](src/app/components/ui/rodape-site.tsx)
- **Quando usar:** RodapeSite (rodapé do site): Rodapé compartilhado de um site: logo + links de navegação em cima, copyright, cidade e crédito do design system embaixo. Três variantes:
- **Componentes:**
  - `RodapeSite` (props: `variante`, `logo`, `rotuloLogo`, `inicioHref`, `links`, `privacidade`, `rotuloPreferencias`, `onPreferenciasCookies`, `areaRestrita`, `copyright`, `cidade`, `credito`, `rotuloNav`, `novaAba`, `espacoFlutuante`, `className`)
- **Onde ver:** Padrões do site › Rodapé (`site#site-rodape`) · Molduras e estados › Rodapé do site (`molduras#molduras-rodape`) · Templates › Landing page (`templates#template-landing`)

### scroll-area

- **Arquivo:** [src/app/components/ui/scroll-area.tsx](src/app/components/ui/scroll-area.tsx)
- **Quando usar:** Área com barra de rolagem estilizada.
- **Componentes:**
  - `ScrollArea` (props: `className`, `children`)
  - `ScrollBar` (props: `className`, `orientation`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### secao-fixa

- **Arquivo:** [src/app/components/ui/secao-fixa.tsx](src/app/components/ui/secao-fixa.tsx)
- **Quando usar:** SecaoFixa (título ou imagem parado enquanto o texto rola): Uma seção em duas colunas para conteúdo longo (etapas de um método, perguntas, uma história em partes): no computador (a partir de 1024 px), a coluna `fixo` (o título com a introdução, ou uma imagem) fica parada ao lado enquanto a coluna de texto rola; quando a seção acaba, as duas saem juntas.
- **Componentes:**
  - `SecaoFixa` (props: `fixo`, `children`, `lado`, `topo`, `className`, `style`)
- **Onde ver:** Navegação de landing page › Seção fixa (`navegacao-landing#nav-secao-fixa`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`)

### segmented-control

- **Arquivo:** [src/app/components/ui/segmented-control.tsx](src/app/components/ui/segmented-control.tsx)
- **Quando usar:** SegmentedControl (controle segmentado): Opções acopladas, uma selecionada por vez, que se tocam como botões. Use para escolhas curtas e exclusivas (2 a 5 opções, rótulos de uma ou duas palavras): filtro, condição, período, modo de exibição. Sempre há uma opção selecionada. Teclado: setas movem a seleção; Tab entra e sai do grupo.
- **Componentes:**
  - `SegmentedControl` (props: `options`, `value`, `defaultValue`, `onValueChange`, `variant`, `size`, `fullWidth`, `className`)
- **Funções e constantes:** `useEscolhaSegmentada`
- **Onde ver:** Templates › Painel (`templates#template-painel`) · Botões › Controle segmentado (`buttons#segmented`) · Exibição de dados › Grade de miniaturas (`data#grade-de-miniaturas`) · e mais 20 seções (ver `catalogo.json`)

### select

- **Arquivo:** [src/app/components/ui/select.tsx](src/app/components/ui/select.tsx)
- **Quando usar:** Lista de seleção em campo de 40 px.
- **Componentes:**
  - `Select`
  - `SelectGroup`
  - `SelectValue`
  - `SelectTrigger` (props: `className`, `size`, `children`)
  - `SelectContent` (props: `className`, `children`, `position`)
  - `SelectLabel` (props: `className`)
  - `SelectItem` (props: `className`, `children`)
  - `SelectSeparator` (props: `className`)
  - `SelectScrollUpButton` (props: `className`)
  - `SelectScrollDownButton` (props: `className`)
- **Onde ver:** Botões › Botão suave (`buttons#botao-suave`) · Botões › Controle segmentado (`buttons#segmented`) · Templates › Caixa de entrada (`templates#template-inbox`) · e mais 3 seções (ver `catalogo.json`)

### seletor-de-etapa

- **Arquivo:** [src/app/components/ui/seletor-de-etapa.tsx](src/app/components/ui/seletor-de-etapa.tsx)
- **Quando usar:** Seletor de etapa (igual nos dois DS): mostra em que etapa um processo está (Cadastro → Treinamento → Ativa) e deixa mudar para outra com um toque, como na ficha de um parceiro numa área administrativa. Por que não os que já existiam: o Stepper é o progresso de um assistente (as etapas futuras não abrem e não têm explicação); o SegmentedControl troca uma vista, sem ordem nem etapas já passadas.
- **Componentes:**
  - `SeletorDeEtapa` (props: `etapas`, `atual`, `onEscolher`, `salvando`, `feita`, `rotulo`, `textos`, `className`)
- **Onde ver:** Linha do tempo › Seletor de etapa (`timeline#seletor-de-etapa`)

### selo

- **Arquivo:** [src/app/components/ui/selo.tsx](src/app/components/ui/selo.tsx)
- **Quando usar:** Selo (tag do hero): OBSOLETO. Use a EtiquetaComMarcador (ui/etiqueta.tsx): As etiquetas são tipos com um desenho só: todas as etiquetas do hero têm o mesmo tamanho de texto, a mesma altura e a mesma cor. O Selo continua existindo só para quem já o usa não quebrar: ele desenha a EtiquetaComMarcador, com o mesmo tamanho, cor e altura. - dot e icon viram o marcador (o ponto ou o ícone);
- **Componentes:**
  - `Selo` (props: `dot`, `icon`, `tone`, `size`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### selo-secao

- **Arquivo:** [src/app/components/ui/selo-secao.tsx](src/app/components/ui/selo-secao.tsx)
- **Quando usar:** SeloSecao (selo de seção): OBSOLETO. Use a EtiquetaDeSecao (ui/etiqueta.tsx): A etiqueta de seção tem um desenho só, o de "PROVA SOCIAL & RECONHECIMENTO", em dois tamanhos (25 px no celular, 30 px a partir de 640 px), sem ponto e sem ícone. O SeloSecao continua existindo só para quem já o usa não quebrar: ele desenha a EtiquetaDeSecao. - icon deixa de aparecer (o tipo não tem ícone);
- **Componentes:**
  - `SeloSecao` (props: `icon`, `size`)
- **Onde ver:** Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Hero › Hero (`hero#hero`)

### sem-viuvas

- **Arquivo:** [src/app/components/ui/sem-viuvas.ts](src/app/components/ui/sem-viuvas.ts)
- **Quando usar:** Sem viúvas: uma linha nunca termina com uma palavra curta solta (artigo, preposição, conjunção ou pronome curto, como "e", "a", "o", "ou", "de", "no", "para", "com"). A palavra curta fica presa à palavra seguinte por um espaço que não quebra (U+00A0), e as duas mudam de linha juntas: "Não foi possível importar a planilha" nunca quebra em "importar a / planilha".
- **Funções e constantes:** `semViuvas`, `semViuvasNos`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### separator

- **Arquivo:** [src/app/components/ui/separator.tsx](src/app/components/ui/separator.tsx)
- **Quando usar:** Linha divisória horizontal ou vertical.
- **Componentes:**
  - `Separator` (props: `className`, `orientation`, `decorative`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### sheet

- **Arquivo:** [src/app/components/ui/sheet.tsx](src/app/components/ui/sheet.tsx)
- **Quando usar:** Painel lateral sobre o conteúdo; prende o foco e fecha com Esc.
- **Componentes:**
  - `Sheet`
  - `SheetTrigger`
  - `SheetClose`
  - `SheetContent` (props: `className`, `children`, `side`)
  - `SheetHeader` (props: `className`)
  - `SheetFooter` (props: `className`)
  - `SheetTitle` (props: `className`)
  - `SheetDescription` (props: `className`)
- **Onde ver:** Overlays (`overlays`, fora das seções)

### shine-border

- **Arquivo:** [src/app/components/ui/shine-border.tsx](src/app/components/ui/shine-border.tsx)
- **Quando usar:** Combinações de cores prontas, só com tokens do design system. O dourado é o token `--warning` (âmbar), que fica mais vivo no tema escuro.
- **Componentes:**
  - `ShineBorder` (props: `borderWidth`, `duration`, `shineColor`, `preset`, `className`, `style`)
  - `BrilhoDeSelecionado` (props: `className`): Borda do card selecionado (trazido do FindLook Design System, mesmo nome e mesma API): o brilho que corre por cima da borda de 2 px na primária dos cards que se escolhem (CartaoDeEscolha).
- **Funções e constantes:** `shinePresets`, `molduraDoSelecionavel`
- **Onde ver:** Cards › Shine Border (`cards#card-shine`)

### side-panel

- **Arquivo:** [src/app/components/ui/side-panel.tsx](src/app/components/ui/side-panel.tsx)
- **Quando usar:** SidePanel (painel lateral / gaveta): o modelo "lateral" da Sobreposição (ui/sobreposicao.tsx), com nomes próprios.
- **Componentes:**
  - `SidePanel`: Raiz. Aceita também confirmarAoFechar e bloquearFechamento (da Sobreposição).
  - `SidePanelTrigger`
  - `SidePanelClose`: Fecha o painel (respeita a confirmação e o bloqueio da raiz).
  - `SidePanelContent` (props: `width`, `side`, `closeLabel`): Contêiner do painel: o modelo "lateral" da Sobreposição, com as zonas em `children`.
  - `SidePanelHeader` (props: `eyebrow`, `title`, `description`, `compactOnScroll`, `children`, `className`): Cabeçalho fixo: etiqueta (P no celular, M a partir de 640 px), título (20 px no celular, 32 px a partir de 640 px), texto de apoio e um conteúdo extra opcional em `children` (por exemplo, o progresso de um cadastro).
  - `SidePanelBody`: Corpo rolável. Com a barra de ação depois dele, ganha respiro embaixo para o último campo sair de baixo do degradê.
  - `SidePanelActions` (props: `className`): Barra de ação fixa na base (botão principal), sem linha em cima: a faixa espelha o cabeçalho, do transparente à cor cheia, e o conteúdo rola por baixo do degradê. Só o botão recebe o clique; o degradê deixa passar rolagem e toque.
  - `SidePanelFooter`: Nota discreta abaixo da barra de ação: cadeado + "Ambiente seguro.", centralizada, na mesma faixa da barra (sem linha entre as duas) e sem nome de marca ao lado (classe .ds-painel-lateral__rodape do theme.css).
- **Onde ver:** Painel lateral › Comportamento (`sidepanel#sidepanel-behavior`) · Painel lateral › Formulário de contato (`sidepanel#sidepanel-contact`) · Menu lateral › Barra superior e menu lateral (`menu-lateral#casca-do-painel`) · e mais 5 seções (ver `catalogo.json`)

### sidebar

- **Arquivo:** [src/app/components/ui/sidebar.tsx](src/app/components/ui/sidebar.tsx)
- **Quando usar:** Navegação lateral recolhível para aplicativos.
- **Componentes:**
  - `SidebarProvider` (props: `defaultOpen`, `open`, `onOpenChange`, `className`, `style`, `children`)
  - `Sidebar` (props: `side`, `variant`, `collapsible`, `className`, `children`)
  - `SidebarTrigger` (props: `className`, `onClick`)
  - `SidebarRail` (props: `className`)
  - `SidebarInset` (props: `className`)
  - `SidebarInput` (props: `className`)
  - `SidebarHeader` (props: `className`)
  - `SidebarFooter` (props: `className`)
  - `SidebarSeparator` (props: `className`)
  - `SidebarContent` (props: `className`)
  - `SidebarGroup` (props: `className`)
  - `SidebarGroupLabel` (props: `className`, `asChild`)
  - `SidebarGroupAction` (props: `className`, `asChild`)
  - `SidebarGroupContent` (props: `className`)
  - `SidebarMenu` (props: `className`)
  - `SidebarMenuItem` (props: `className`)
  - `SidebarMenuButton` (props: `asChild`, `isActive`, `variant`, `size`, `tooltip`, `className`)
  - `SidebarMenuAction` (props: `className`, `asChild`, `showOnHover`)
  - `SidebarMenuBadge` (props: `className`)
  - `SidebarMenuSkeleton` (props: `className`, `showIcon`)
  - `SidebarMenuSub` (props: `className`)
  - `SidebarMenuSubItem` (props: `className`)
  - `SidebarMenuSubButton` (props: `asChild`, `size`, `isActive`, `className`)
- **Funções e constantes:** `useSidebar`
- **Variantes:** `variant` = `default` · `outline`; `size` = `default` · `sm` · `lg`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### simulacao

- **Arquivo:** [src/app/components/ui/simulacao.tsx](src/app/components/ui/simulacao.tsx)
- **Quando usar:** Simulacao (demonstração em etapas: tópicos + tela simulada): Conta um processo em etapas com uma tela de exemplo que muda a cada etapa, como "Da conexão à colaboração" numa página de apresentação (tópicos clicáveis à esquerda e a tela do sistema à direita). Cada tópico tem título, uma frase e a cena (qualquer conteúdo do DS: um formulário de exemplo com MockDeCampo, um cartão de pessoa, uma conversa).
- **Componentes:**
  - `Simulacao` (props: `topicos`, `intro`, `topoDaTela`, `intervalo`, `autoAvancar`, `rotulo`, `textos`, `className`)
  - `MockDeCampo` (props: `rotulo`, `valor`, `tipo`, `opcoes`, `selecionadas`, `aberta`, `obrigatorio`, `digitar`, `atraso`, `largo`, `className`)
- **Funções e constantes:** `useCenaAtiva`
- **Onde ver:** Seções do site › Simulação em etapas (`secoes-site#secoes-simulacao`)

### skeleton

- **Arquivo:** [src/app/components/ui/skeleton.tsx](src/app/components/ui/skeleton.tsx)
- **Quando usar:** Espaço de carregamento no formato do conteúdo.
- **Componentes:**
  - `Skeleton` (props: `className`)
- **Onde ver:** Feedback › Skeleton (`feedback#skeleton`) · Cards › Estados (`cards#card-states`) · Rótulos (`badges`, fora das seções) · e mais 1 seções (ver `catalogo.json`)

### slider

- **Arquivo:** [src/app/components/ui/slider.tsx](src/app/components/ui/slider.tsx)
- **Quando usar:** Controle deslizante para escolher um valor ou intervalo.
- **Componentes:**
  - `Slider` (props: `className`, `defaultValue`, `value`, `min`, `max`)
- **Onde ver:** Cards › Testar o vidro (`cards#card-glass-teste`)

### sobreposicao

- **Arquivo:** [src/app/components/ui/sobreposicao.tsx](src/app/components/ui/sobreposicao.tsx)
- **Quando usar:** Sobreposição: os quatro modelos de janela que abrem sobre a página sem tirar a pessoa de onde ela está.
- **Componentes:**
  - `Sobreposicao` (props: `open`, `defaultOpen`, `onOpenChange`, `confirmarAoFechar`, `textosDaConfirmacao`, `bloquearFechamento`, `children`): Raiz: controla abrir e fechar (controlada com open/onOpenChange ou sozinha com defaultOpen).
  - `SobreposicaoGatilho`
  - `SobreposicaoFechar` (props: `onClick`, `asChild`): Botão ou link que fecha (respeita a confirmação e o bloqueio).
  - `SobreposicaoConteudo` (props: `modelo`, `modeloNoCelular`, `alturaFixa`, `lado`, `larguraDoLateral`, `rotuloFechar`, `className`, `children`): A caixa: fundo escurecido + a caixa do modelo, com as zonas (cabeçalho, corpo, ações, rodapé) em `children`.
  - `SobreposicaoCabecalho` (props: `etiqueta`, `titulo`, `descricao`, `compactarAoRolar`, `children`, `className`): Cabeçalho fixo, numa faixa clara que se dissolve em degradê sobre o corpo (o conteúdo rola por baixo do degradê). Título 20 px no celular e 32 px a partir de 640 px; etiqueta P no celular e M a partir de 640 px.
  - `SobreposicaoRecolhivel` (props: `children`, `className`): Parte do conteúdo extra do cabeçalho que some quando ele encolhe (por exemplo, "Etapa 2 de 9" ou um aviso).
  - `SobreposicaoCorpo` (props: `className`, `onScroll`): Corpo: a única área que rola. Informa a rolagem ao cabeçalho (encolhe depois de 24 px rolados e volta perto do topo, com folga entre os dois para não ficar piscando). Com pouco conteúdo para rolar, o cabeçalho não encolhe.
  - `SobreposicaoAcoes` (props: `className`): Ações fixas na base: a principal à direita, a secundária antes dela; o conteúdo rola por baixo do degradê.
  - `SobreposicaoRodape` (props: `className`): Nota discreta embaixo das ações (cadeado + "Ambiente seguro."), centralizada.
- **Funções e constantes:** `useSobreposicaoCompacta`
- **Onde ver:** Janelas e folhas (`sobreposicoes`, fora das seções)

### sonner

- **Arquivo:** [src/app/components/ui/sonner.tsx](src/app/components/ui/sonner.tsx)
- **Quando usar:** Tema atual: segue a classe .dark do documento (sem depender de next-themes).
- **Componentes:**
  - `Toaster` (props: `duration`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### stepper

- **Arquivo:** [src/app/components/ui/stepper.tsx](src/app/components/ui/stepper.tsx)
- **Quando usar:** Stepper (indicador de etapas) — progresso de um formulário em várias telas: Mostra em que etapa a pessoa está, o que já fez e o que vem depois, com etapas de mesma largura, em quatro desenhos (abas numeradas, trilha com ícones, barra de progresso e lista vertical) e no StepperAcordeao. O mesmo arquivo nos dois design systems (Dani Moscatelli e FindLook), com os tokens de cada marca.
- **Componentes:**
  - `Stepper` (props: `etapas`, `atual`, `concluidas`, `comAtencao`, `aguardando`, `desabilitadas`, `onIrPara`, `variante`, `rotulo`, `textos`, `className`)
  - `StepperAcordeao` (props: `etapas`, `atual`, `concluidas`, `comAtencao`, `aguardando`, `desabilitadas`, `onIrPara`, `rotulo`, `textos`, `acoes`, `nivel`, `children`, `className`): StepperAcordeao: todas as etapas numa página só, uma embaixo da outra, como um checkout. Cada etapa é um card. - Fechada, a etapa mostra sempre o título e a descrição curta (nunca os dados preenchidos), sem chevron.
- **Onde ver:** Etapas (Stepper) › Visão geral (`stepper#stepper-demo`) · Etapas (Stepper) › Estados das etapas (`stepper#stepper-estados`) · Etapas (Stepper) › Modelos (`stepper#stepper-modelos`) · e mais 3 seções (ver `catalogo.json`)

### surgir-ao-rolar

- **Arquivo:** [src/app/components/ui/surgir-ao-rolar.tsx](src/app/components/ui/surgir-ao-rolar.tsx)
- **Quando usar:** No servidor (renderização no servidor) não existe layout: useEffect lá, useLayoutEffect no navegador.
- **Componentes:**
  - `SurgirAoRolar` (props: `as`, `efeito`, `escalonar`, `passo`, `atraso`, `raiz`, `limiar`, `margem`, `repetir`, `duracao`, `className`, `style`, `children`)
  - `TituloQueSurge` (props: `as`, `children`, `passo`, `atraso`, `destaque`, `raiz`, `limiar`, `margem`, `repetir`, `duracao`, `className`, `style`)
- **Funções e constantes:** `useSurgirAoRolar`
- **Onde ver:** Navegação de landing page › Surgir ao rolar e voltar ao topo (`navegacao-landing#nav-surgir`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Padrões do site › Entrada ao rolar (`site#site-entrada`)

### switch

- **Arquivo:** [src/app/components/ui/switch.tsx](src/app/components/ui/switch.tsx)
- **Quando usar:** Interruptor: trilho de 44 × 24 px; no toque, a área clicável tem 44 px de altura, sem mudar o desenho.
- **Componentes:**
  - `Switch` (props: `className`)
- **Onde ver:** Templates › Painel (`templates#template-painel`) · Botões › Controle segmentado (`buttons#segmented`) · Botões › Alternador compacto (`buttons#alternador-compacto`) · e mais 5 seções (ver `catalogo.json`)

### tabela-adaptavel

- **Arquivo:** [src/app/components/ui/tabela-adaptavel.tsx](src/app/components/ui/tabela-adaptavel.tsx)
- **Quando usar:** Tabela adaptável: o mesmo componente nos dois DS (FindLook e Dani Moscatelli): seleção, ordem controlada (ordem + onOrdenar) ou da própria tabela, e as colunas que cabem pela medida da largura (`largura`). A tabela das listas do painel (parceiros, pesquisas, contatos) que nunca rola para o lado.
- **Componentes:**
  - `TabelaAdaptavel` (props: `colunas`, `linhas`, `chave`, `legenda`, `mostrarLegenda`, `ordemInicial`, `textos`, `rotuloDaLinha`, `selecionadas`, `onSelecionadasChange`, `linhaAtual`, `acoes`, `larguraDasAcoes`, `ordem`, `onOrdenar`, `moldura`, `larguraDaLista`, `vazio`, `className`)
  - `BarraDeFerramentasDaTabela` (props: `busca`, `children`, `filtrosAtivos`, `className`): Barra de ferramentas
- **Onde ver:** Campos › Tabela adaptável (`campos#campos-tabela`) · Campos › Tabela com linha atual (`campos#tabela-linha-atual`) · Gráficos › Como escolher (`graficos#graficos-escolher`) · e mais 6 seções (ver `catalogo.json`)

### table

- **Arquivo:** [src/app/components/ui/table.tsx](src/app/components/ui/table.tsx)
- **Quando usar:** Tabela de dados com cabeçalho e linhas.
- **Componentes:**
  - `Table` (props: `className`)
  - `TableHeader` (props: `className`)
  - `TableBody` (props: `className`)
  - `TableFooter` (props: `className`)
  - `TableRow` (props: `className`)
  - `TableHead` (props: `className`)
  - `TableCell` (props: `className`)
  - `TableCaption` (props: `className`)
- **Onde ver:** Templates › Landing page (`templates#template-landing`)

### tabs

- **Arquivo:** [src/app/components/ui/tabs.tsx](src/app/components/ui/tabs.tsx)
- **Quando usar:** Dois estilos de abas, escolhidos pelo lugar onde ficam (regra do DS): - "pilula" (padrão): trilho cinza com a aba escolhida em branco. Só dentro de um card. - "sublinhado": rótulos soltos sobre uma linha divisória sutil, com a aba escolhida marcada por um indicador na cor da marca. Para abas direto no fundo da página, fora de cards.
- **Componentes:**
  - `Tabs` (props: `className`)
  - `TabsList` (props: `className`, `estilo`, `children`): Lista de abas (pílula): nunca rola para o lado. Quando as abas não cabem numa linha, quebram para a linha de baixo. No celular (abaixo de 640 px) viram uma grade de colunas iguais (quantas couberem com 8rem cada, em geral duas), na largura …
  - `TabsTrigger` (props: `className`, `children`)
  - `TabsContent` (props: `className`)
- **Funções e constantes:** `abasSublinhadas`
- **Onde ver:** Feedback › Abas (`feedback#tabs`) · Etapas (Stepper) › Área de conteúdo (`stepper#stepper-conteudo`) · Rótulos (`badges`, fora das seções)

### textarea

- **Arquivo:** [src/app/components/ui/textarea.tsx](src/app/components/ui/textarea.tsx)
- **Quando usar:** Textarea. `contador` (com maxLength) mostra "120 de 500" embaixo, alinhado à borda esquerda do campo: cinza enquanto há folga, no tom de aviso quando faltam 10% ou menos e no tom de erro no limite. Para leitores de tela, o aviso só fala quando faltam 20 caracteres ou menos ("Restam 12 caracteres"), para não anunciar cada letra.
- **Componentes:**
  - `Textarea` (props: `className`, `contador`, `maxLength`, `onChange`): forwardRef: a ref chega ao <textarea> (Radix asChild, react-hook-form), como no Button e no Input.
- **Onde ver:** Botões › Botão suave (`buttons#botao-suave`) · Campos › Prefixo, sufixo e desabilitado (`campos#campo-com-prefixo`) · Templates › Contato (`templates#template-contact`) · e mais 4 seções (ver `catalogo.json`)

### timeline

- **Arquivo:** [src/app/components/ui/timeline.tsx](src/app/components/ui/timeline.tsx)
- **Quando usar:** Timeline (linha do tempo) — como numa seção "Como funciona" de sites e landing pages.
- **Componentes:**
  - `Timeline` (props: `etapas`, `alternar`, `limite`, `checkNasFeitas`, `animar`, `nivel`, `className`)
- **Onde ver:** Linha do tempo › Demonstração (`timeline#timeline-demo`) · Linha do tempo › Uso (`timeline#timeline-usage`) · Início › Novidades (`overview#whats-new`) · e mais 2 seções (ver `catalogo.json`)

### toggle

- **Arquivo:** [src/app/components/ui/toggle.tsx](src/app/components/ui/toggle.tsx)
- **Quando usar:** Botão que fica pressionado (liga/desliga).
- **Componentes:**
  - `Toggle` (props: `className`, `variant`, `size`)
- **Funções e constantes:** `toggleVariants`
- **Variantes:** `variant` = `default` · `outline`; `size` = `default` · `sm` · `lg`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### toggle-group

- **Arquivo:** [src/app/components/ui/toggle-group.tsx](src/app/components/ui/toggle-group.tsx)
- **Quando usar:** Grupo de botões que ligam e desligam.
- **Componentes:**
  - `ToggleGroup` (props: `className`, `variant`, `size`, `children`)
  - `ToggleGroupItem` (props: `className`, `children`, `variant`, `size`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### tooltip

- **Arquivo:** [src/app/components/ui/tooltip.tsx](src/app/components/ui/tooltip.tsx)
- **Quando usar:** Tooltip e Dica: o padrão único dos balões, igual nos dois DS: todos são brancos, com borda fina e uma seta que liga o balão à informação que ele explica. Fundo --popover (branco no tema claro), borda de 1 px --border-strong (a --border some sobre o fundo cinza), cantos --radius-md (12 px: o token mais perto dos 10 px do modelo aprovado), sombra --shadow-md e uma seta com a mesma borda fina, que aponta para o que o …
- **Componentes:**
  - `SetaDoBalao` (props: `className`, `style`): A seta do balão: um losango com a mesma borda fina, recortado pela metade. Sobe 1 px para cobrir a borda do balão onde os dois se encontram, assim a borda do balão continua pela seta sem linha no meio. 16 × 8 px.
  - `TooltipProvider` (props: `delayDuration`)
  - `Tooltip` (props: `open`, `defaultOpen`, `onOpenChange`, `abrirNoToque`, `children`)
  - `TooltipTrigger` (props: `onPointerDown`, `onClick`)
  - `TooltipContent` (props: `className`, `sideOffset`, `collisionPadding`, `variante`, `seta`, `children`)
  - `Dica` (props: `texto`, `children`, `variante`, `lado`, `alinhar`, `abrirNoToque`, `aberto`, `onAbertoChange`, `className`): Dica (tipos 1 e 2): o jeito curto de pôr um balão num elemento. <Dica texto="Notificações"><Button size="icon" aria-label="Notificações"><Bell /></Button></Dica> <Dica variante="longa" texto="Buscas feitas por pessoas da sua região que …
  - `DicaDeAvatar` (props: `nome`, `papel`, `foto`, `children`, `lado`, `abrirNoToque`, `onAbertoChange`, `acompanhar`): Tipo 5, tooltip do avatar: ao passar o mouse, focar ou tocar no avatar, a foto, o nome e o papel da pessoa.
  - `BotaoComMotivo` (props: `motivo`, `ladoDoMotivo`, `varianteDoMotivo`, `onClick`, `className`): Motivo do botão desabilitado: no botão cinza (desabilitado), a mensagem aparece num tooltip padrão ao passar o mouse. Um botão desabilitado de verdade (disabled) não recebe o mouse nem o foco;
- **Funções e constantes:** `classeDoBalao`
- **Onde ver:** Overlays › Tooltips (`overlays#tooltips`) · Overlays › 1. Dica curta (`overlays#tooltip-curta`) · Overlays › 2. Dica longa (`overlays#tooltip-longa`) · e mais 52 seções (ver `catalogo.json`)

### tooltip-informacional

- **Arquivo:** [src/app/components/ui/tooltip-informacional.tsx](src/app/components/ui/tooltip-informacional.tsx)
- **Quando usar:** TooltipInformacional (tipo 3 do padrão de balões): um cartão pequeno com título, números e uma ação, preso ao que foi escolhido por uma seta. O modelo é um bairro escolhido num mapa ("Bairro selecionado / nome do bairro / região / quantas lojas há no bairro / quantas há para conferir / Ver lojas do bairro"). Mesmo desenho dos outros balões (branco, borda fina, cantos de 12 px, sombra média, seta com borda);
- **Componentes:**
  - `TooltipInformacional` (props: `rotulo`, `titulo`, `descricao`, `numeros`, `acoes`, `children`, `gatilho`, `ancora`, `aberto`, `abertoInicial`, `onAbertoChange`, `lado`, `alinhar`, `limite`, `acompanhar`, `manterAbertoEm`, `textoFechar`, `previa`, `className`)
- **Onde ver:** Overlays › 3. Tooltip informacional (`overlays#tooltip-informacional`) · Overlays › Tooltips (`overlays#tooltips`)

### upload

- **Arquivo:** [src/app/components/ui/upload.tsx](src/app/components/ui/upload.tsx)
- **Quando usar:** Upload Área de arrastar e soltar, lista de arquivos com progresso e estados, imagem única com prévia e galeria de imagens. Os componentes não enviam nada: recebem arquivos, validam e expõem callbacks. O envio é responsabilidade do produto.
- **Componentes:**
  - `UploadTextsProvider` (props: `textos`, `children`)
  - `UploadDropzone` (props: `onFiles`, `accept`, `maxSize`, `maxFiles`, `multiple`, `disabled`, `capture`, `title`, `description`, `actionLabel`, `error`, `onError`, `size`, `className`, `icon`)
  - `UploadItem` (props: `item`, `onRemove`, `onRetry`, `className`): Item e lista
  - `UploadList` (props: `items`, `onRemove`, `onRetry`, `className`)
  - `ImageUpload` (props: `value`, `onChange`, `shape`, `size`, `label`, `accept`, `maxSize`, `onError`, `className`, `capture`, `ocupado`, `textoOcupado`, `iniciais`): Imagem única com prévia
  - `ImageGrid` (props: `images`, `onAdd`, `onRemove`, `onSetCover`, `coverId`, `max`, `accept`, `maxSize`, `onError`, `className`, `addLabel`)
- **Funções e constantes:** `uploadTextosPt`, `uploadTextosEn`, `useUploadTexts`, `formatBytes`, `fileKind`, `validateFiles`
- **Onde ver:** Upload › Área de soltar (`upload#upload-dropzone`) · Upload › Imagem enviando e iniciais (`upload#imagem-enviando`)

### use-mobile

- **Arquivo:** [src/app/components/ui/use-mobile.ts](src/app/components/ui/use-mobile.ts)
- **Quando usar:** Hook que diz se a tela tem tamanho de celular.
- **Funções e constantes:** `useIsMobile`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### utils

- **Arquivo:** [src/app/components/ui/utils.ts](src/app/components/ui/utils.ts)
- **Quando usar:** O tailwind-merge precisa conhecer os tokens de tamanho de texto do DS (text-body, text-caption etc.); sem isso, ele os confundiria com cores (text-primary) e jogaria um deles fora ao juntar as classes.
- **Funções e constantes:** `cn`, `semViuvas`, `semViuvasNos`
- **Onde ver:** Grid e espaçamento › Grid de colunas (`grid#grid-colunas`) · Grid e espaçamento › Ritmo vertical (`grid#grid-ritmo`) · Cards › Borda, sombra e raio (`cards#card-layout`) · e mais 16 seções (ver `catalogo.json`)

## 2. Padrões ainda só em demonstração (não importáveis)

Templates e padrões que existem **só dentro das páginas de demonstração** (`src/app/components/showcase/`) e não são exportados de `ui/`. **Use exatamente este visual; se precisar no produto, peça para promover a componente.** Esta lista é o backlog de promoção a componente (seguindo o processo de `propostas/README.md`).

Como a lista é feita: componentes locais das páginas de demonstração (`function X(` ou `const X = (...) =>` que devolvem JSX) com elementos de estilo visual feito à mão (borda, fundo, raio ou sombra no `className`), mais todos os templates. Ficam de fora as peças da própria documentação (títulos, rótulos, molduras e tabelas de especificação: `Bullets`, `Callout`, `CardGrid`, `CodeBlock`, `ConteudoFalso`, `CopyBtn`, `CopyLinkButton`, `CustomTooltip`, `DataTable`, `DoDont`, `DownloadButton`, `Linhas`, `Moldura`, `MolduraCelular`, `Mono`, `NavCard`, `PageHeader`, `PageSection`, `PaginaFalsa`, `Panel`, `Parte`, `Pill`, `RegraDasLinhas`, `Rotulo`, `RotuloVariante`, `SectionBlock`, `SectionHeader`, `SectionLabel`, `ShowcaseCard`, `SpecCard`, `StepBadge`, `SubSection`, `SubTitle`, `Swatch`, `TemplateFrame`, `TemplateLabel`, `TextLink`, `Token`, `TokenRowItem`, `TokenTable`, `VejaEm`) e os componentes que só montam componentes do DS sem estilo próprio. "Marcação à mão" é o número de elementos com estilo visual próprio.

### 2.1 Templates (10)

Telas inteiras montadas nas páginas de demonstração. Para uma tela parecida no produto, parta do template (mesma estrutura e as mesmas peças).

| Padrão | Onde ver | Arquivo | Usa do DS | Marcação à mão |
|---|---|---|---|---|
| `PainelTemplate`<br>Template do painel: casca (barra superior, menu lateral recolhível, gaveta no celular) e a página Início. | Templates › Painel (`templates#template-painel`) (+2) | [src/app/components/showcase/PainelTemplates.tsx:153](src/app/components/showcase/PainelTemplates.tsx#L153) | `AlertaComAcao`, `BarraSuperiorDoPainel`, `BotaoDeNotificacoes`, `BotaoDoAlerta`, `Button`, `CabecalhoDaPagina`, `CardComCabecalho`, `CardIndicador` +18 | 1 |
| `CascaDoTemplate`<br>Casca dos templates: a mesma do template do Painel, com o menu montado a partir de uma lista de itens. | Templates › Dashboard (`templates#template-dashboard`) (+1) | [src/app/components/showcase/TemplatesResponsivos.tsx:54](src/app/components/showcase/TemplatesResponsivos.tsx#L54) | `BarraSuperiorDoPainel`, `BotaoDeNotificacoes`, `Button`, `GatilhoDaConta`, `GrupoDoMenu`, `IconeComBase`, `ItemDoMenu`, `MenuLateral` +7 | 1 |
| `DashboardTemplate` | Templates › Dashboard (`templates#template-dashboard`) | [src/app/components/showcase/TemplatesResponsivos.tsx:138](src/app/components/showcase/TemplatesResponsivos.tsx#L138) | `BarraSuperiorDoPainel`, `BotaoDeNotificacoes`, `Button`, `CabecalhoDaPagina`, `CardComCabecalho`, `CardIndicador`, `ChipDeEstado`, `ConteudoDaDicaDeGrafico` +14 | 0 |
| `SettingsTemplate` | Templates › Configurações (`templates#template-settings`) | [src/app/components/showcase/TemplatesResponsivos.tsx:229](src/app/components/showcase/TemplatesResponsivos.tsx#L229) | `AbasDaPagina`, `BarraSuperiorDoPainel`, `BotaoDeNotificacoes`, `Button`, `CabecalhoDaPagina`, `Card`, `CardComCabecalho`, `CardContent` +18 | 1 |
| `InboxTemplate`<br>Caixa de entrada: a CaixaDeEntrada do DS. Lista e leitura lado a lado a partir de 42rem de largura da própria caixa; antes disso, uma coisa por vez, com Voltar. Abrir uma notificação marca como lida. | Templates › Caixa de entrada (`templates#template-inbox`) | [src/app/components/showcase/TemplatesResponsivos.tsx:388](src/app/components/showcase/TemplatesResponsivos.tsx#L388) | `Button`, `CabecalhoDaPagina`, `CaixaDeEntrada`, `EstadoVazio`, `IconeComBase`, `Select` | 3 |
| `LandingTemplate` | Templates › Landing page (`templates#template-landing`) | [src/app/components/showcase/TemplatesResponsivos.tsx:522](src/app/components/showcase/TemplatesResponsivos.tsx#L522) | `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`, `BarraDeNumeros`, `Button`, `Card`, `CardComCabecalho` +32 | 14 |
| `AuthTemplate`<br>3. Login / Auth Template | Templates › Autenticação (`templates#template-auth`) | [src/app/components/showcase/TemplatesShowcase.tsx:91](src/app/components/showcase/TemplatesShowcase.tsx#L91) | `Button`, `Campo`, `EstadoFinal`, `MolduraDeConta` | 0 |
| `TeamTemplate`<br>Equipe: card nunca rola para o lado. Abaixo de 40rem de largura, a tabela vira lista (LinhaDeLista, com função, situação e ações embaixo do texto); a partir dela, a tabela, com a coluna Entrada só a partir de 48rem. | Templates › Equipe (`templates#template-team`) | [src/app/components/showcase/TemplatesShowcase.tsx:208](src/app/components/showcase/TemplatesShowcase.tsx#L208) | `Button`, `CabecalhoDaPagina`, `ChipDeEstado`, `Input`, `LinhaDeLista`, `Pagination`, `PaginationContent`, `PaginationItem` +1 | 6 |
| `PricingTemplate` | Templates › Preços (`templates#template-pricing`) | [src/app/components/showcase/TemplatesShowcase.tsx:404](src/app/components/showcase/TemplatesShowcase.tsx#L404) | `CabecalhoDaPagina`, `GradeDeCards`, `Nota`, `Select`, `Switch` | 7 |
| `ContactTemplate` | Templates › Contato (`templates#template-contact`) | [src/app/components/showcase/TemplatesShowcase.tsx:578](src/app/components/showcase/TemplatesShowcase.tsx#L578) | `Button`, `Checkbox`, `Input`, `Label`, `Select`, `SelectContent`, `SelectItem`, `SelectTrigger` +2 | 9 |

### 2.2 Padrões nas páginas de componentes (51)

Peças de interface (cards, painéis, menus, controles) desenhadas à mão dentro das páginas de componentes. São as primeiras candidatas a virar componente.

| Padrão | Onde ver | Arquivo | Usa do DS | Marcação à mão |
|---|---|---|---|---|
| `PecasDoPainel` | Templates › Peças do painel (`templates#template-painel-pecas`) | [src/app/components/showcase/PainelTemplates.tsx:218](src/app/components/showcase/PainelTemplates.tsx#L218) | `Badge`, `BarraDeComposicao`, `Button`, `Card`, `CardComCabecalho`, `CardIndicador`, `ChipDeEstado`, `GradeDeCards` +2 | 3 |
| `Secao` | Templates › Landing page (`templates#template-landing`) | [src/app/components/showcase/TemplatesResponsivos.tsx:508](src/app/components/showcase/TemplatesResponsivos.tsx#L508) |  | 1 |
| `RegraDoIconeComBase` | Templates › Ícone com base (`templates#template-icone-com-base`) | [src/app/components/showcase/shared/RegraDoIconeComBase.tsx:27](src/app/components/showcase/shared/RegraDoIconeComBase.tsx#L27) | `Card`, `GlassCard`, `GlassScene`, `GradeDeCards`, `IconeComBase` | 1 |
| `CanvasRevealCard`<br>Cards com revelação em canvas (usado na página Cards › Animação). | Cards › Animação (`cards#card-animacao`) | [src/app/components/showcase/BackgroundsShowcase.tsx:502](src/app/components/showcase/BackgroundsShowcase.tsx#L502) | `SegmentedControl` | 4 |
| `CenaDoVidro`<br>Cena do seletor: usa o fundo escolhido; fora do seletor, é a cena padrão (GlassScene). | Cards › Vidro: acabamentos (`cards#card-glass`) (+3) | [src/app/components/showcase/CardShowcase.tsx:114](src/app/components/showcase/CardShowcase.tsx#L114) | `DoodleTexture`, `GlassScene` | 2 |
| `GlassTestCard`<br>Card de teste: título e subtítulo reais sobre o vidro, com avaliação de contraste (WCAG AA) e alerta dentro do card quando a configuração compromete a acessibilidade. | Cards › Vidro: acabamentos (`cards#card-glass`) (+2) | [src/app/components/showcase/CardShowcase.tsx:176](src/app/components/showcase/CardShowcase.tsx#L176) | `GlassCard` | 1 |
| `GlassFinishPicker` | Cards › Testar o vidro (`cards#card-glass-teste`) | [src/app/components/showcase/CardShowcase.tsx:214](src/app/components/showcase/CardShowcase.tsx#L214) | `Button`, `DoodleTexture`, `GlassCard`, `GlassScene`, `GradeDeCards`, `SegmentedControl`, `Slider` | 2 |
| `CardPorFundo` | Cards › Por fundo (`cards#card-fundos`) | [src/app/components/showcase/CardShowcase.tsx:333](src/app/components/showcase/CardShowcase.tsx#L333) | `Button`, `Card` | 2 |
| `DemoMesmaAltura`<br>Dois cards lado a lado; o interruptor põe muito conteúdo no segundo e a GradeDeCards troca para um por linha. | Cards › Mesma altura ou um por linha (`cards#card-mesma-altura`) | [src/app/components/showcase/CardShowcase.tsx:358](src/app/components/showcase/CardShowcase.tsx#L358) | `Badge`, `Button`, `Card`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardMidia` +4 | 2 |
| `CardDeExemplo`<br>Card pequeno dos exemplos certo e errado. | Cards › Mesma altura ou um por linha (`cards#card-mesma-altura`) | [src/app/components/showcase/CardShowcase.tsx:430](src/app/components/showcase/CardShowcase.tsx#L430) | `Button`, `Card`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle` | 2 |
| `CardsDeKpi`<br>Cards de KPI: métrica, ícone, minigráfico e tendência (usados na página Cards). | Cards › Arquitetura de informação (`cards#card-ia`) | [src/app/components/showcase/DataShowcase.tsx:427](src/app/components/showcase/DataShowcase.tsx#L427) | `GradeDeCards` | 2 |
| `WobbleCardConteudo`<br>Card com wobble: demonstração com controles (usada na página Cards). | Cards › Animação (`cards#card-animacao`) | [src/app/components/showcase/MotionShowcase.tsx:1824](src/app/components/showcase/MotionShowcase.tsx#L1824) |  | 5 |
| `ShineBorderConteudo`<br>Shine Border: velocidades, combinações de cor, tokens e acessibilidade (usado na página Cards). | Cards › Shine Border (`cards#card-shine`) | [src/app/components/showcase/MotionShowcase.tsx:1928](src/app/components/showcase/MotionShowcase.tsx#L1928) | `ShineBorder` | 5 |
| `CardExemplo`<br>Card de exemplo da regra: título, texto e a linha da ação. | Cards › A ação no card (`cards#card-acao`) | [src/app/components/showcase/shared/AcaoNoCardDocs.tsx:47](src/app/components/showcase/shared/AcaoNoCardDocs.tsx#L47) | `Card`, `CardContent`, `CardDescription`, `CardHeader`, `CardTitle` | 1 |
| `CardDeEtapaExemplo`<br>Card de etapa de cadastro (exemplo das ações em link): título, texto e o rodapé com Voltar e Salvar. | Cards › A ação no card (`cards#card-acao`) | [src/app/components/showcase/shared/AcaoNoCardDocs.tsx:60](src/app/components/showcase/shared/AcaoNoCardDocs.tsx#L60) | `AcoesDoCard`, `Card`, `CardDescription`, `CardHeader`, `CardTitle` | 1 |
| `RoscaAntiga`<br>Earlier donut, reproduced only for comparison (thick ring, number of parts in the centre, graphite as a peer series). | Gráficos › Rosca (`graficos#graficos-rosca`) | [src/app/components/showcase/GraficosShowcase.tsx:29](src/app/components/showcase/GraficosShowcase.tsx#L29) |  | 1 |
| `Cartao` | Gráficos › Cores dos gráficos (`graficos#graficos-cores`) (+3) | [src/app/components/showcase/GraficosShowcase.tsx:75](src/app/components/showcase/GraficosShowcase.tsx#L75) |  | 1 |
| `CartaoDoCatalogo`<br>Catalog card: name, component, when to use, the chart, the reading caveat and See data. | Gráficos › (`graficos#graficos-catalogo-comparacao`) (+5) | [src/app/components/showcase/GraficosShowcase.tsx:121](src/app/components/showcase/GraficosShowcase.tsx#L121) | `TabelaDeDados` | 5 |
| `Familia` | Gráficos › (`graficos#graficos-catalogo-comparacao`) (+5) | [src/app/components/showcase/GraficosShowcase.tsx:156](src/app/components/showcase/GraficosShowcase.tsx#L156) | `GradeDeCards` | 1 |
| `Tag` | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:45](src/app/components/showcase/shared/RegraDasLinhas.tsx#L45) | `Badge` | 1 |
| `Celular`<br>Moldura com a largura de um celular (360 px), para mostrar a linha como ela fica no telefone. É moldura de aparelho, não card de conteúdo: o par certo/errado fica fora da regra de mesma altura (data-cards-ignorar na grade do par). | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:57](src/app/components/showcase/shared/RegraDasLinhas.tsx#L57) |  | 3 |
| `ListaCerta`<br>Exemplo certo, com LinhaDeLista: tags e ações numa linha própria embaixo do texto, hover e seleção na linha inteira, sem cantos. | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:85](src/app/components/showcase/shared/RegraDasLinhas.tsx#L85) | `Badge`, `Checkbox`, `LinhaDeLista` | 2 |
| `ListaErrada`<br>Exemplo errado (o erro que originou a regra): áreas de grid "l1 sit" / "res res" no celular. A segunda linha do texto passa por baixo da tag e da lixeira, e o hover é uma caixa cinza arredondada só no bloco do texto. | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:130](src/app/components/showcase/shared/RegraDasLinhas.tsx#L130) | `Badge` | 2 |
| `ListaDescricaoLonga` | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:196](src/app/components/showcase/shared/RegraDasLinhas.tsx#L196) | `Badge`, `LinhaDeLista` | 2 |
| `MolduraDoExemplo`<br>Moldura de um exemplo ao vivo, com um rótulo opcional. | Feedback › Nota (`feedback#nota`) (+4) | [src/app/components/showcase/shared/DocDeComponente.tsx:98](src/app/components/showcase/shared/DocDeComponente.tsx#L98) |  | 1 |
| `ClaroEscuro`<br>Duas molduras lado a lado: o tema da página e o escuro (a classe .dark troca os tokens só dentro dela). | Rótulos › (`badges#badges`) (+5) | [src/app/components/showcase/shared/EtiquetasDocs.tsx:62](src/app/components/showcase/shared/EtiquetasDocs.tsx#L62) | `GradeDeCards`, `ItemDaGrade` | 1 |
| `DrawerDemo`<br>Drawer | Overlays | [src/app/components/showcase/OverlaysShowcase.tsx:100](src/app/components/showcase/OverlaysShowcase.tsx#L100) | `Button`, `Sheet`, `SheetContent`, `SheetDescription`, `SheetFooter`, `SheetHeader`, `SheetTitle` | 2 |
| `DataNaJanela`<br>Campo de data dentro de uma janela: o Popover com o Calendar abre ancorado no campo, por cima da janela. | Overlays › Diálogos (`overlays#dialogs`) | [src/app/components/showcase/OverlaysShowcase.tsx:149](src/app/components/showcase/OverlaysShowcase.tsx#L149) | `Button`, `Calendar`, `Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogTitle`, `Popover` +2 | 1 |
| `Ficha`<br>Quando não usar, variações, estados e acessibilidade de um tipo, em lista de definição. | Overlays › 1. Dica curta (`overlays#tooltip-curta`) (+7) | [src/app/components/showcase/shared/TooltipsDocs.tsx:28](src/app/components/showcase/shared/TooltipsDocs.tsx#L28) |  | 1 |
| `Palco` | Overlays › 1. Dica curta (`overlays#tooltip-curta`) (+4) | [src/app/components/showcase/shared/TooltipsDocs.tsx:41](src/app/components/showcase/shared/TooltipsDocs.tsx#L41) |  | 1 |
| `DemoCurta`<br>1. Dica curta | Overlays › 1. Dica curta (`overlays#tooltip-curta`) | [src/app/components/showcase/shared/TooltipsDocs.tsx:48](src/app/components/showcase/shared/TooltipsDocs.tsx#L48) | `Button`, `Dica` | 1 |
| `DemoInformacional`<br>3. Tooltip informacional | Overlays › 3. Tooltip informacional (`overlays#tooltip-informacional`) | [src/app/components/showcase/shared/TooltipsDocs.tsx:106](src/app/components/showcase/shared/TooltipsDocs.tsx#L106) | `Button`, `TooltipInformacional` | 2 |
| `DemoMenuDaConta`<br>6. Tooltip do menu da conta | Overlays › 6. Tooltip do menu da conta (`overlays#tooltip-menu-da-conta`) | [src/app/components/showcase/shared/TooltipsDocs.tsx:212](src/app/components/showcase/shared/TooltipsDocs.tsx#L212) | `ItemDaConta`, `MenuDaConta` | 1 |
| `DemoValidacao`<br>Mensagem abaixo (validação) | Overlays › Mensagem abaixo (validação) (`overlays#mensagem-abaixo`) | [src/app/components/showcase/shared/TooltipsDocs.tsx:264](src/app/components/showcase/shared/TooltipsDocs.tsx#L264) | `AnuncioDeErros`, `Button`, `Campo` | 1 |
| `SecaoEscopo`<br>Uma seção "Onde podemos atuar" de exemplo, com a entrada ao rolar (subir). | Padrões do site › Entrada ao rolar (`site#site-entrada`) | [src/app/components/showcase/SitePatternsShowcase.tsx:462](src/app/components/showcase/SitePatternsShowcase.tsx#L462) | `CardDeFrente`, `CurvaSecao`, `EtiquetaDeSecao`, `GradeDeFrentes`, `SurgirAoRolar` | 1 |
| `SecaoArtigos`<br>Cabeçalho de uma seção "Insights & Artigos", com o desfoque; os cards são blocos neutros. | Padrões do site › Entrada ao rolar (`site#site-entrada`) | [src/app/components/showcase/SitePatternsShowcase.tsx:510](src/app/components/showcase/SitePatternsShowcase.tsx#L510) | `CardDeArtigo`, `EtiquetaDeSecao`, `SurgirAoRolar`, `TituloQueSurge` | 1 |
| `CardComLuzDocs` | Padrões do site › Card com luz (`site#site-frentes`) | [src/app/components/showcase/shared/CardComLuzDocs.tsx:49](src/app/components/showcase/shared/CardComLuzDocs.tsx#L49) | `Card`, `CardContent`, `CardDeFrente`, `CardDescription`, `CardHeader`, `CardTitle`, `GradeDeCards`, `GradeDeFrentes` +1 | 2 |
| `DemoCampos` | Campos › Campo e máscaras (`campos#campos-campo`) | [src/app/components/showcase/CamposShowcase.tsx:44](src/app/components/showcase/CamposShowcase.tsx#L44) | `Button`, `Campo`, `CampoDeCnpj`, `CampoDeEmail`, `CampoDeTelefone`, `CampoEstadoCidade`, `GradeDeCampos`, `ResumoDeErros` +1 | 1 |
| `DemoCalendario` | Campos › Seletor de data (Calendar) (`campos#campos-calendario`) | [src/app/components/showcase/CamposShowcase.tsx:202](src/app/components/showcase/CamposShowcase.tsx#L202) | `Calendar` | 1 |
| `Palco`<br>Palco cinza das demonstrações: a cápsula branca flutua sobre o fundo da página, como no site. | Campos › Campo com botão (`campos#campo-com-botao`) | [src/app/components/showcase/shared/SecaoCampoComBotao.tsx:25](src/app/components/showcase/shared/SecaoCampoComBotao.tsx#L25) |  | 1 |
| `DemoCaixa`<br>Peças da área administrativa: caixa de entrada, conversa, agenda do mês, cadastro em etapas e quadro. Todos os nomes e mensagens são de exemplo. | Peças da área administrativa › Caixa de entrada (`pecas-admin#admin-caixa`) | [src/app/components/showcase/PecasAdminShowcase.tsx:24](src/app/components/showcase/PecasAdminShowcase.tsx#L24) | `Avatar`, `AvatarFallback`, `BalaoDaConversa`, `BotaoDeEnvio`, `CaixaDeEntrada`, `Campo`, `ChipDeEstado`, `Conversa` +1 | 1 |
| `SecaoBeneficiosDosDoisLados` | Seções do site › Benefícios dos dois lados (`secoes-site#secoes-beneficios`) | [src/app/components/showcase/shared/SecaoBeneficiosDosDoisLados.tsx:22](src/app/components/showcase/shared/SecaoBeneficiosDosDoisLados.tsx#L22) | `BeneficiosDosDoisLados`, `GradeDeCards` | 2 |
| `CaixaDeRolagem`<br>Caixa de demonstração com rolagem própria (região rolável, alcançável pelo teclado). | Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) (+5) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:45](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L45) |  | 2 |
| `Recheio`<br>Blocos neutros para dar rolagem às demonstrações (decorativos). | Navegação de landing page › Parallax (`navegacao-landing#nav-parallax`) (+1) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:97](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L97) |  | 2 |
| `DemoDeEstados` | Janelas e folhas | [src/app/components/showcase/SobreposicoesShowcase.tsx:377](src/app/components/showcase/SobreposicoesShowcase.tsx#L377) | `Alert`, `AlertDescription`, `AlertTitle`, `Button`, `Campo`, `ChipFiltravel`, `EstadoFinal`, `EstadoVazio` +8 | 1 |
| `EsbocoDaAnatomia`<br>Anatomia: a caixa desenhada com as mesmas classes, parada na página | Janelas e folhas | [src/app/components/showcase/SobreposicoesShowcase.tsx:445](src/app/components/showcase/SobreposicoesShowcase.tsx#L445) | `Button`, `EtiquetaComMarcador`, `Progress`, `Skeleton` | 4 |
| `Miniatura`<br>Miniatura de cada modelo, para o comparativo | Janelas e folhas | [src/app/components/showcase/SobreposicoesShowcase.tsx:474](src/app/components/showcase/SobreposicoesShowcase.tsx#L474) |  | 8 |
| `ContactPanelDemo`<br>Variante: formulário de contato do site | Painel lateral › Comportamento (`sidepanel#sidepanel-behavior`) (+1) | [src/app/components/showcase/SidePanelShowcase.tsx:40](src/app/components/showcase/SidePanelShowcase.tsx#L40) | `SidePanel`, `SidePanelActions`, `SidePanelBody`, `SidePanelContent`, `SidePanelFooter`, `SidePanelHeader`, `SidePanelTrigger` | 10 |
| `PainelDeExemplo`<br>Painel parado, dentro da página, só para mostrar as faixas: role o corpo e veja os campos sumirem no degradê. | Painel lateral › Faixas do cabeçalho e da ação (`sidepanel#sidepanel-faixas`) | [src/app/components/showcase/shared/SecaoFaixasDoPainel.tsx:28](src/app/components/showcase/shared/SecaoFaixasDoPainel.tsx#L28) | `Button`, `Campo`, `EtiquetaComMarcador`, `GradeDeCampos` | 1 |
| `FluxoDeExemplo`<br>Fluxo de exemplo (um por modelo) | Etapas (Stepper) › Visão geral (`stepper#stepper-demo`) (+1) | [src/app/components/showcase/StepperShowcase.tsx:178](src/app/components/showcase/StepperShowcase.tsx#L178) | `AlertaComAcao`, `AnuncioDeErros`, `BarraDaEtapa`, `BlocoDeRevisao`, `Button`, `Campo`, `CartaoDeEscolha`, `EstadoFinal` +7 | 1 |
| `BarraDeExemplo`<br>Controles: os estados da barra | Etapas (Stepper) › Voltar e Continuar (`stepper#stepper-controles`) | [src/app/components/showcase/StepperShowcase.tsx:315](src/app/components/showcase/StepperShowcase.tsx#L315) |  | 1 |

### 2.3 Demonstrações nas páginas de fundamentos e diretrizes (52)

Exemplos que ilustram uma regra (usabilidade, acessibilidade, movimento, marca, tokens). Normalmente não vão para o produto como estão; servem de referência de comportamento.

| Padrão | Onde ver | Arquivo | Usa do DS | Marcação à mão |
|---|---|---|---|---|
| `LogoCard`<br>Logo card | Identidade de marca › Logo vertical (`brand#brand-logo-vertical`) (+2) | [src/app/components/showcase/BrandShowcase.tsx:89](src/app/components/showcase/BrandShowcase.tsx#L89) | `Dica` | 3 |
| `ColorChip`<br>Color chip | Identidade de marca › Paleta da marca (`brand#brand-colors`) | [src/app/components/showcase/BrandShowcase.tsx:128](src/app/components/showcase/BrandShowcase.tsx#L128) |  | 2 |
| `RuleCard`<br>Do / Don't card | Identidade de marca › Regras de uso (`brand#brand-rules`) | [src/app/components/showcase/BrandShowcase.tsx:160](src/app/components/showcase/BrandShowcase.tsx#L160) |  | 2 |
| `DemoDoGrid`<br>Demonstração do grid: as colunas, a margem e a calha da tela escolhida, em escala dentro da página. | Grid e espaçamento › Grid de colunas (`grid#grid-colunas`) | [src/app/components/showcase/GridShowcase.tsx:33](src/app/components/showcase/GridShowcase.tsx#L33) |  | 3 |
| `Bloco`<br>Exemplo de composição sobre o grid: blocos com span por tela. | Grid e espaçamento › Como usar (`grid#grid-uso`) | [src/app/components/showcase/GridShowcase.tsx:58](src/app/components/showcase/GridShowcase.tsx#L58) |  | 1 |
| `PaginaAbaixoDoCabecalho` | Grid e espaçamento › Espaço abaixo do cabeçalho (`grid#grid-cabecalho`) (+1) | [src/app/components/showcase/shared/PaginaAbaixoDoCabecalho.tsx:19](src/app/components/showcase/shared/PaginaAbaixoDoCabecalho.tsx#L19) | `Button`, `CabecalhoDoSite`, `PaginaDeErro`, `SegmentedControl` | 2 |
| `TargetDemo`<br>Touch targets | Usabilidade › Tamanho de alvo (`usability#ux-targets`) | [src/app/components/showcase/UsabilityShowcase.tsx:18](src/app/components/showcase/UsabilityShowcase.tsx#L18) |  | 1 |
| `UndoDemo` | Usabilidade › Ações destrutivas (`usability#ux-destructive`) | [src/app/components/showcase/UsabilityShowcase.tsx:83](src/app/components/showcase/UsabilityShowcase.tsx#L83) |  | 6 |
| `StatesDemo` | Usabilidade › Estados de conteúdo (`usability#ux-states`) | [src/app/components/showcase/UsabilityShowcase.tsx:147](src/app/components/showcase/UsabilityShowcase.tsx#L147) | `Button`, `EstadoVazio` | 4 |
| `HierarchyDemo`<br>Button hierarchy | Usabilidade › Hierarquia de ações (`usability#ux-hierarchy`) | [src/app/components/showcase/UsabilityShowcase.tsx:220](src/app/components/showcase/UsabilityShowcase.tsx#L220) | `Button` | 1 |
| `Descoberta` | Tom de voz e UX writing | [src/app/components/showcase/EscritaDeInteligencia.tsx:32](src/app/components/showcase/EscritaDeInteligencia.tsx#L32) |  | 4 |
| `EscritaDeInteligencia` | Tom de voz e UX writing | [src/app/components/showcase/EscritaDeInteligencia.tsx:75](src/app/components/showcase/EscritaDeInteligencia.tsx#L75) | `Dica`, `GradeDeCards` | 8 |
| `ContrastTable` | Acessibilidade › Contraste (`accessibility#a11y-contrast`) | [src/app/components/showcase/AccessibilityShowcase.tsx:68](src/app/components/showcase/AccessibilityShowcase.tsx#L68) |  | 3 |
| `ContrastChecker` | Acessibilidade › Contraste (`accessibility#a11y-contrast`) | [src/app/components/showcase/AccessibilityShowcase.tsx:122](src/app/components/showcase/AccessibilityShowcase.tsx#L122) |  | 1 |
| `FocusDemo`<br>Focus | Acessibilidade › Foco (`accessibility#a11y-focus`) | [src/app/components/showcase/AccessibilityShowcase.tsx:185](src/app/components/showcase/AccessibilityShowcase.tsx#L185) |  | 3 |
| `TabsDemo`<br>Keyboard: roving tablist | Acessibilidade › Teclado (`accessibility#a11y-keyboard`) | [src/app/components/showcase/AccessibilityShowcase.tsx:213](src/app/components/showcase/AccessibilityShowcase.tsx#L213) |  | 2 |
| `FormDemo`<br>Forms | Acessibilidade › Formulários e rótulos (`accessibility#a11y-forms`) | [src/app/components/showcase/AccessibilityShowcase.tsx:269](src/app/components/showcase/AccessibilityShowcase.tsx#L269) |  | 1 |
| `MotionDemo`<br>Motion | Acessibilidade › Motion (`accessibility#a11y-motion`) | [src/app/components/showcase/AccessibilityShowcase.tsx:332](src/app/components/showcase/AccessibilityShowcase.tsx#L332) |  | 2 |
| `Checklist` | Acessibilidade › Checklist (`accessibility#a11y-checklist`) | [src/app/components/showcase/AccessibilityShowcase.tsx:383](src/app/components/showcase/AccessibilityShowcase.tsx#L383) |  | 2 |
| `GradientControls`<br>Inline control panel — lives inside the card, outside the preview | Fundos › Gradiente animado (`backgrounds#gradient-anim-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:158](src/app/components/showcase/BackgroundsShowcase.tsx#L158) | `Dica` | 1 |
| `GradientAnimCard`<br>Dedicated card for Gradient Animation — combines preview + controls + docs | Fundos › Gradiente animado (`backgrounds#gradient-anim-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:208](src/app/components/showcase/BackgroundsShowcase.tsx#L208) | `Button`, `Dica`, `SegmentedControl` | 3 |
| `BigBangCard`<br>BIG BANG CARD — previews with controls | Fundos › Vórtice (`backgrounds#vortex-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1112](src/app/components/showcase/BackgroundsShowcase.tsx#L1112) | `SegmentedControl` | 3 |
| `BgLinesCard`<br>BG LINES CARD — previews with controls | Fundos › Linhas de fundo (`backgrounds#bg-lines-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1179](src/app/components/showcase/BackgroundsShowcase.tsx#L1179) | `SegmentedControl` | 3 |
| `EffectCard` | Fundos | [src/app/components/showcase/BackgroundsShowcase.tsx:1392](src/app/components/showcase/BackgroundsShowcase.tsx#L1392) | `SegmentedControl` | 3 |
| `DoodleTextureCard`<br>DOODLE TEXTURE — textura de ícones de traço | Fundos › Textura doodle (`backgrounds#doodle-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1535](src/app/components/showcase/BackgroundsShowcase.tsx#L1535) | `Button`, `DoodleTexture`, `SegmentedControl` | 6 |
| `SpringPlayground` | Motion Design › Física de mola (`motion#spring`) | [src/app/components/showcase/MotionShowcase.tsx:309](src/app/components/showcase/MotionShowcase.tsx#L309) |  | 3 |
| `MagneticButton` | Motion Design › Interações de hover (`motion#hover`) | [src/app/components/showcase/MotionShowcase.tsx:609](src/app/components/showcase/MotionShowcase.tsx#L609) |  | 1 |
| `DurationBars` | Motion Design › Tokens de movimento (`motion#motion-tokens`) | [src/app/components/showcase/MotionShowcase.tsx:1063](src/app/components/showcase/MotionShowcase.tsx#L1063) |  | 1 |
| `OrbitCanvas` | Motion Design › Círculos orbitais (`motion#orbiting-circles`) | [src/app/components/showcase/MotionShowcase.tsx:1411](src/app/components/showcase/MotionShowcase.tsx#L1411) |  | 1 |
| `AvatarOrbitCanvas` | Motion Design › Círculos orbitais (`motion#orbiting-circles`) | [src/app/components/showcase/MotionShowcase.tsx:1554](src/app/components/showcase/MotionShowcase.tsx#L1554) | `DicaDeAvatar` | 1 |
| `Segmentado`<br>Controles da demonstração | Header global | [src/app/components/showcase/HeaderShowcase.tsx:94](src/app/components/showcase/HeaderShowcase.tsx#L94) |  | 1 |
| `Capa`<br>Fundos por trás do header | Header global | [src/app/components/showcase/HeaderShowcase.tsx:142](src/app/components/showcase/HeaderShowcase.tsx#L142) |  | 4 |
| `DemoHeader`<br>Demonstração: janela com rolagem própria | Header global | [src/app/components/showcase/HeaderShowcase.tsx:166](src/app/components/showcase/HeaderShowcase.tsx#L166) |  | 39 |
| `CardOpcao`<br>Cards de explicação, com atalho para a demonstração | Header global | [src/app/components/showcase/HeaderShowcase.tsx:553](src/app/components/showcase/HeaderShowcase.tsx#L553) | `AcoesDoCard` | 3 |
| `PartesDoComponente`<br>As partes da página de um componente, na ordem padrão, com o índice "Nesta página" no topo. prefixo: o começo das âncoras de cada parte (por exemplo, "header-global-landing" → "header-global-landing-anatomia"). | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:49](src/app/components/showcase/shared/DocDeComponente.tsx#L49) |  | 2 |
| `ContextosDeUso`<br>Contextos de uso: onde usar (com ícone) e, em separado, onde não usar. | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:108](src/app/components/showcase/shared/DocDeComponente.tsx#L108) | `IconeComBase` | 2 |
| `AnatomiaInterativa`<br>Anatomia: o exemplo ao vivo e a lista numerada das partes. Ao apontar (mouse ou foco) uma parte da lista, ela ganha um contorno no exemplo; no toque, um toque fixa o destaque e outro solta. | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:162](src/app/components/showcase/shared/DocDeComponente.tsx#L162) |  | 3 |
| `TabelaDeAtributos`<br>Tabela de atributos: nome, uso (obrigatório, opcional, condicional), o que faz e o padrão. Vira lista no celular. | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:237](src/app/components/showcase/shared/DocDeComponente.tsx#L237) | `ChipDeEstado`, `TabelaAdaptavel` | 1 |
| `ListaVerificada`<br>Lista com marca de verificação (acessibilidade, especificações curtas). | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:269](src/app/components/showcase/shared/DocDeComponente.tsx#L269) |  | 1 |
| `TabelaDeCombinacoes`<br>Combinações: cada linha diz quais atributos andam juntos e para que serve. | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:284](src/app/components/showcase/shared/DocDeComponente.tsx#L284) |  | 2 |
| `MenuDeExemplo`<br>Menu de exemplo: grupos, contador, grupo que abre e fecha, divisor e card de ajuda. | Menu lateral › Menu lateral (`menu-lateral#menu-lateral`) | [src/app/components/showcase/MenuLateralShowcase.tsx:23](src/app/components/showcase/MenuLateralShowcase.tsx#L23) | `CardDeAjuda`, `DivisorDoMenu`, `GrupoDoMenu`, `ItemDoMenu`, `MenuLateral`, `MenuLateralProvider`, `NavDoMenu`, `TopoDoMenu` | 1 |
| `IlustracaoDeExemplo`<br>Ilustração de exemplo (só desta demonstração): um troféu sobre círculos nos tons da marca. | Cabeçalho interno › Cabeçalho interno (`cabecalho-interno#cabecalho-interno`) | [src/app/components/showcase/CabecalhoInternoShowcase.tsx:19](src/app/components/showcase/CabecalhoInternoShowcase.tsx#L19) |  | 2 |
| `ExemploPadrao` | Cabeçalho interno › Cabeçalho interno (`cabecalho-interno#cabecalho-interno`) | [src/app/components/showcase/CabecalhoInternoShowcase.tsx:42](src/app/components/showcase/CabecalhoInternoShowcase.tsx#L42) | `AbasDaPagina`, `CabecalhoDaPagina` | 1 |
| `ExemploTematico` | Cabeçalho interno › Cabeçalho interno (`cabecalho-interno#cabecalho-interno`) | [src/app/components/showcase/CabecalhoInternoShowcase.tsx:72](src/app/components/showcase/CabecalhoInternoShowcase.tsx#L72) | `AbasDaPagina`, `CabecalhoDaPagina` | 1 |
| `FundoDaPagina`<br>Fundo da página do painel, onde o cabeçalho fica (sem card em volta). É também o lugar da barra de ações do celular e do tablet (data-destino-da-barra, com o próprio contexto de posição): cada exemplo segue a largura como uma tela de … | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:81](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L81) |  | 1 |
| `MolduraAjustavel`<br>Moldura de largura ajustável (demonstração): no computador, o controle estreita a área do cabeçalho, para ver a ordem em que ele se ajusta (trilha com 3, 2 e 1 nível e, abaixo de 768 px, as ações logo abaixo do texto). | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:128](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L128) | `Button`, `Slider` | 1 |
| `MiniaturaDeLargura`<br>Miniatura de uma largura (demonstração): o cabeçalho montado numa largura fixa, como numa tela daquele tamanho, e reduzido para caber no espaço da página. | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:207](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L207) | `Button`, `Dialog`, `DialogContent`, `DialogDescription`, `DialogHeader`, `DialogTitle`, `DialogTrigger` | 3 |
| `AreaQueArrasta`<br>Área da janela ampliada que rola para os lados: com o dedo, a rolagem do próprio aparelho; com o mouse, dá para arrastar (a mão aberta mostra que dá). Recebe o foco (as setas rolam) e tem nome para leitores de tela. | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:290](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L290) |  | 1 |
| `ConteudoDaAba`<br>Conteúdo de exemplo embaixo do cabeçalho (o painel da aba ativa). | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:318](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L318) | `Card`, `CardContent` | 3 |
| `TelaDeExemplo`<br>Tela de exemplo: o cabeçalho com abas e conteúdo, numa moldura com rolagem própria. A moldura é marcada com data-destino-da-barra (e cria o próprio contexto de posição), então a barra flutuante do celular fica no pé dela. | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:338](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L338) | `AbasDaPagina`, `CabecalhoDaPagina`, `Card`, `CardContent` | 1 |
| `ImagemDeExemplo`<br>Imagem de exemplo (fictícia): um quadro nos tons da marca, no lugar da foto ou ilustração da página. | Hero › Hero (`hero#hero`) | [src/app/components/showcase/HeroShowcase.tsx:27](src/app/components/showcase/HeroShowcase.tsx#L27) |  | 2 |
| `ExemploDeHero`<br>Hero de exemplo, com rolagem própria: selo, título, frase, ação e foto; a seção seguinte fica no branco da aba. | Hero › Hero (`hero#hero`) | [src/app/components/showcase/HeroShowcase.tsx:38](src/app/components/showcase/HeroShowcase.tsx#L38) | `Button`, `CabecalhoDoSite`, `CartaoFlutuante`, `Heading`, `HeroComAba`, `SeloSecao` | 3 |

### 2.4 Seções com marcação feita à mão no próprio corpo (48)

Seções que montam peças direto na página, sem componente local, com 3 ou mais elementos de estilo próprio. Antes de copiar uma delas, confira se a peça já existe na seção 1.

| Seção | Arquivo | Usa do DS | Marcação à mão |
|---|---|---|---|
| Desenvolvimento › Plataformas (`develop#dev-platforms`) | [src/app/components/showcase/DevelopShowcase.tsx:227](src/app/components/showcase/DevelopShowcase.tsx#L227) |  | 3 |
| Identidade de marca › Uso do símbolo (`brand#brand-symbol-usage`) | [src/app/components/showcase/BrandShowcase.tsx:323](src/app/components/showcase/BrandShowcase.tsx#L323) |  | 3 |
| Identidade de marca › Responsividade (`brand#brand-responsive`) | [src/app/components/showcase/BrandShowcase.tsx:445](src/app/components/showcase/BrandShowcase.tsx#L445) |  | 17 |
| Identidade de marca › Área de respiro (`brand#brand-clearspace`) | [src/app/components/showcase/BrandShowcase.tsx:708](src/app/components/showcase/BrandShowcase.tsx#L708) |  | 10 |
| Fundamentos › Paleta de cores (`colors#colors`) | [src/app/components/showcase/FoundationShowcase.tsx:126](src/app/components/showcase/FoundationShowcase.tsx#L126) |  | 5 |
| Fundamentos › Tipografia (`colors#typography`) | [src/app/components/showcase/FoundationShowcase.tsx:205](src/app/components/showcase/FoundationShowcase.tsx#L205) | `Heading` | 38 |
| Grid e espaçamento › Ritmo vertical (`grid#grid-ritmo`) | [src/app/components/showcase/GridShowcase.tsx:187](src/app/components/showcase/GridShowcase.tsx#L187) | `GradeDeCards` | 3 |
| Grid e espaçamento › Como usar (`grid#grid-uso`) | [src/app/components/showcase/GridShowcase.tsx:244](src/app/components/showcase/GridShowcase.tsx#L244) |  | 3 |
| Design Tokens › O que são tokens (`tokens#tokens-intro`) | [src/app/components/showcase/TokensShowcase.tsx:115](src/app/components/showcase/TokensShowcase.tsx#L115) | `GradeDeCards`, `ItemDaGrade` | 8 |
| Design Tokens › As três camadas (`tokens#tokens-hierarchy`) | [src/app/components/showcase/TokensShowcase.tsx:205](src/app/components/showcase/TokensShowcase.tsx#L205) |  | 21 |
| Design Tokens › Guia para designers (`tokens#tokens-design`) | [src/app/components/showcase/TokensShowcase.tsx:336](src/app/components/showcase/TokensShowcase.tsx#L336) |  | 3 |
| Design Tokens › IA e tokens (`tokens#tokens-ia`) | [src/app/components/showcase/TokensShowcase.tsx:415](src/app/components/showcase/TokensShowcase.tsx#L415) |  | 8 |
| Design Tokens › Implementação em código (`tokens#tokens-definition`) | [src/app/components/showcase/TokensShowcase.tsx:633](src/app/components/showcase/TokensShowcase.tsx#L633) |  | 12 |
| Tom de voz e UX writing › Tipos de informação (`voice#escrita-tipos`) | [src/app/components/showcase/VoiceShowcase.tsx:125](src/app/components/showcase/VoiceShowcase.tsx#L125) |  | 3 |
| Fundos › Guia de composição (`backgrounds#section-backgrounds`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1680](src/app/components/showcase/BackgroundsShowcase.tsx#L1680) |  | 8 |
| Motion Design › Física de mola (`motion#spring`) | [src/app/components/showcase/MotionShowcase.tsx:270](src/app/components/showcase/MotionShowcase.tsx#L270) | `Button` | 3 |
| Motion Design › Stagger e sequências (`motion#stagger`) | [src/app/components/showcase/MotionShowcase.tsx:407](src/app/components/showcase/MotionShowcase.tsx#L407) |  | 3 |
| Motion Design › Interações de hover (`motion#hover`) | [src/app/components/showcase/MotionShowcase.tsx:467](src/app/components/showcase/MotionShowcase.tsx#L467) |  | 8 |
| Motion Design › Microinterações (`motion#micro`) | [src/app/components/showcase/MotionShowcase.tsx:656](src/app/components/showcase/MotionShowcase.tsx#L656) | `Button` | 6 |
| Motion Design › Loaders e progresso (`motion#loaders`) | [src/app/components/showcase/MotionShowcase.tsx:815](src/app/components/showcase/MotionShowcase.tsx#L815) | `BalaoDaConversa`, `Conversa`, `GradeDeCards`, `IndicadorDeDigitacao` | 11 |
| Motion Design › Transições de layout (`motion#layout`) | [src/app/components/showcase/MotionShowcase.tsx:970](src/app/components/showcase/MotionShowcase.tsx#L970) |  | 6 |
| Motion Design › Lista animada (`motion#animated-list`) | [src/app/components/showcase/MotionShowcase.tsx:1254](src/app/components/showcase/MotionShowcase.tsx#L1254) |  | 7 |
| Motion Design › Círculos orbitais (`motion#orbiting-circles`) | [src/app/components/showcase/MotionShowcase.tsx:1601](src/app/components/showcase/MotionShowcase.tsx#L1601) |  | 6 |
| Catálogo de componentes › Todos os componentes (`catalogo#catalogo-lista`) | [src/app/components/showcase/CatalogoShowcase.tsx:160](src/app/components/showcase/CatalogoShowcase.tsx#L160) | `Input` | 5 |
| Cards › Borda, sombra e raio (`cards#card-layout`) | [src/app/components/showcase/CardShowcase.tsx:610](src/app/components/showcase/CardShowcase.tsx#L610) | `Card`, `GradeDeCards` | 3 |
| Cards › Estados (`cards#card-states`) | [src/app/components/showcase/CardShowcase.tsx:949](src/app/components/showcase/CardShowcase.tsx#L949) | `Button`, `Card`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`, `GradeDeCards`, `ItemDaGrade` +1 | 3 |
| Cards › Cards aninhados (`cards#card-nested`) | [src/app/components/showcase/CardShowcase.tsx:1095](src/app/components/showcase/CardShowcase.tsx#L1095) | `Card`, `CardDescription`, `CardTitle`, `GradeDeCards` | 5 |
| Cards › A ação no card (`cards#card-acao`) | [src/app/components/showcase/shared/AcaoNoCardDocs.tsx:150](src/app/components/showcase/shared/AcaoNoCardDocs.tsx#L150) | `AcoesDoCard`, `BotaoDeAcoes`, `Button`, `Card`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle` +2 | 4 |
| Gráficos › Cores dos gráficos (`graficos#graficos-cores`) | [src/app/components/showcase/GraficosShowcase.tsx:546](src/app/components/showcase/GraficosShowcase.tsx#L546) | `BarrasEmpilhadas100`, `BarrasOrdenadas`, `GradeDeCards`, `GraficoDeLinhas`, `GraficoDeRosca`, `MapaDeCalorMatricial` | 9 |
| Gráficos › Como escolher (`graficos#graficos-escolher`) | [src/app/components/showcase/GraficosShowcase.tsx:862](src/app/components/showcase/GraficosShowcase.tsx#L862) | `GradeDeCards` | 4 |
| Gráficos › Design de inteligência (`graficos#graficos-inteligencia`) | [src/app/components/showcase/GraficosShowcase.tsx:1130](src/app/components/showcase/GraficosShowcase.tsx#L1130) | `BarrasOrdenadas`, `DescobertaVisual` | 3 |
| Exibição de dados › Gráficos (`data#charts`) | [src/app/components/showcase/DataShowcase.tsx:168](src/app/components/showcase/DataShowcase.tsx#L168) | `ConteudoDaDicaDeGrafico` | 3 |
| Exibição de dados › Tabela (`data#table`) | [src/app/components/showcase/DataShowcase.tsx:261](src/app/components/showcase/DataShowcase.tsx#L261) | `Button`, `ChipDeEstado`, `LinhaDeLista`, `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink` | 8 |
| Feedback › Progresso (`feedback#progress`) | [src/app/components/showcase/FeedbackShowcase.tsx:685](src/app/components/showcase/FeedbackShowcase.tsx#L685) | `MolduraDoCadastro` | 4 |
| Feedback › Skeleton (`feedback#skeleton`) | [src/app/components/showcase/FeedbackShowcase.tsx:737](src/app/components/showcase/FeedbackShowcase.tsx#L737) | `Skeleton` | 7 |
| Rótulos › Avatar (`badges#avatar`) | [src/app/components/showcase/FeedbackShowcase.tsx:814](src/app/components/showcase/FeedbackShowcase.tsx#L814) |  | 4 |
| Rótulos › Etiqueta com marcador (`badges#etiqueta-com-marcador`) | [src/app/components/showcase/shared/EtiquetasDocs.tsx:209](src/app/components/showcase/shared/EtiquetasDocs.tsx#L209) | `Badge`, `EtiquetaComMarcador`, `GradeDeCards`, `ItemDaGrade` | 6 |
| Ícones › Tamanhos e cores (`icons#icon-sizes`) | [src/app/components/showcase/IconsShowcase.tsx:131](src/app/components/showcase/IconsShowcase.tsx#L131) |  | 7 |
| Overlays › Dropdown (`overlays#dropdown`) | [src/app/components/showcase/OverlaysShowcase.tsx:217](src/app/components/showcase/OverlaysShowcase.tsx#L217) | `DropdownMenu`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuSeparator`, `DropdownMenuTrigger` | 4 |
| Overlays › Accordion (`overlays#accordion`) | [src/app/components/showcase/OverlaysShowcase.tsx:345](src/app/components/showcase/OverlaysShowcase.tsx#L345) | `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger` | 8 |
| Padrões do site › Elementos flutuantes (`site#site-flutuantes`) | [src/app/components/showcase/SitePatternsShowcase.tsx:200](src/app/components/showcase/SitePatternsShowcase.tsx#L200) | `AvisoDoWhatsApp`, `BotaoSubir`, `BotaoWhatsApp`, `Button`, `GradeDeCards`, `ItemDaGrade`, `PilulaDeAcao` | 15 |
| Padrões do site › Divisores curvos (`site#site-curvas`) | [src/app/components/showcase/SitePatternsShowcase.tsx:626](src/app/components/showcase/SitePatternsShowcase.tsx#L626) | `CurvaSecao`, `EtiquetaDeSecao` | 3 |
| Seções do site › Botão do WhatsApp (`secoes-site#secoes-botao-whatsapp`) | [src/app/components/showcase/shared/SecoesRedesEDestaques.tsx:238](src/app/components/showcase/shared/SecoesRedesEDestaques.tsx#L238) | `AvisoDoWhatsApp`, `BotaoWhatsApp`, `Button` | 10 |
| Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:286](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L286) | `CurvaSecao`, `HeroComAba`, `MenuDeAncoras`, `ProgressoDeLeitura`, `SecaoFixa`, `SurgirAoRolar` | 5 |
| Navegação de landing page › Curva entre seções (`navegacao-landing#nav-curva`) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:352](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L352) | `CurvaSecao` | 4 |
| Navegação de landing page › Menu de âncoras (`navegacao-landing#nav-menu-ancoras`) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:458](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L458) | `CabecalhoDoSite`, `MenuDeAncoras` | 4 |
| Header global › Logo no celular (`header-global#header-logo-celular`) | [src/app/components/showcase/shared/LogoNoCelularDocs.tsx:23](src/app/components/showcase/shared/LogoNoCelularDocs.tsx#L23) | `AlternadorCompacto` | 3 |
| Etapas (Stepper) › Voltar e Continuar (`stepper#stepper-controles`) | [src/app/components/showcase/StepperShowcase.tsx:774](src/app/components/showcase/StepperShowcase.tsx#L774) | `BarraDaEtapa`, `Campo`, `EtapaDoCadastro`, `MolduraDoCadastro` | 3 |

## 3. Tokens

Todos em [src/styles/theme.css](src/styles/theme.css). No código, use sempre o token (classe do Tailwind ou `var(--token)`), nunca o valor solto. 

**Cor principal: qual token usar** (claro → escuro)

- `--primary`: `#CC4545`
- `--primary-hover`: `--crimson-500 (#B82828)`
- `--primary-foreground`: `#FFFFFF`
- `--primary-text`: `--crimson-500 (#B82828)` → `--crimson-300 (#E88080)`
- `--primary-muted`: `#FAE4E4` → `rgba(212, 77, 77, 0.15)`
- `--primary-muted-foreground`: `--crimson-400 (#D44D4D)` → `--crimson-300 (#E88080)`
- `--ring`: `rgba(212, 77, 77, 0.35)` → `rgba(212, 77, 77, 0.4)`

### 3.1 Escalas de cor (primitivas)

Primitivas: servem de base para os tokens semânticos. Em componentes, prefira os semânticos (3.2).

- **graphite:** 50 `#EDF0F5` · 100 `#D6DCE6` · 200 `#B3BDD0` · 300 `#8898B0` · 400 `#627288` · 500 `#495669` · 600 `#374155` · 700 `#283043` · 800 `#1C2333` · 900 `#131A27` · 950 `#0D1119`
- **crimson:** 50 `#FDF2F2` · 100 `#F9DADA` · 200 `#F3B3B3` · 300 `#E88080` · 400 `#D44D4D` · 500 `#B82828` · 600 `#8C1B1B` · 700 `#6D1313` · 800 `#520E0E` · 900 `#3A0909` · 950 `#220505`

### 3.2 Cores semânticas (use estas no código)

| Token | Claro | Escuro | Papel |
|---|---|---|---|
| `--background` | `#F6F7F9` | `--graphite-950 (#0D1119)` | cinza bem claro, mais claro que o grafite 50: os cards brancos se destacam pela borda |
| `--foreground` | `--graphite-900 (#131A27)` | `#E4E9F0` |  |
| `--foreground-muted` | `--graphite-400 (#627288)` | `--graphite-300 (#8898B0)` |  |
| `--foreground-subtle` | `--graphite-300 (#8898B0)` | `--graphite-400 (#627288)` |  |
| `--primary` | `#CC4545` | igual |  |
| `--primary-hover` | `--crimson-500 (#B82828)` | igual |  |
| `--primary-foreground` | `#FFFFFF` | igual |  |
| `--primary-suave` | `#FCEEEE` | `rgba(212, 77, 77, 0.22)` | selecionado no escuro: --primary-text (#E88080) com 5,3:1 sobre o card |
| `--primary-muted` | `#FAE4E4` | `rgba(212, 77, 77, 0.15)` |  |
| `--primary-muted-foreground` | `--crimson-400 (#D44D4D)` | `--crimson-300 (#E88080)` |  |
| `--primary-text` | `--crimson-500 (#B82828)` | `--crimson-300 (#E88080)` |  |
| `--surface-tint` | `--primary-muted (#FAE4E4)` | igual | faixas e cards de apoio |
| `--etiqueta-secao-fundo` | `--crimson-50 (#FDF2F2)` | `color-mix(in srgb, var(--primary) 15%, transparent)` |  |
| `--etiqueta-secao-borda` | `--crimson-100 (#F9DADA)` | `color-mix(in srgb, var(--primary-text) 35%, transparent)` |  |
| `--secondary` | `#E4E9F0` | `rgba(40, 48, 67, 0.8)` |  |
| `--secondary-hover` | `--graphite-100 (#D6DCE6)` | `rgba(40, 48, 67, 1)` |  |
| `--secondary-foreground` | `--graphite-900 (#131A27)` | `#E4E9F0` |  |
| `--disabled` | `color-mix(in srgb, var(--graphite-100) 50%, var(--graphite-50))` | `color-mix(in srgb, var(--graphite-700) 60%, var(--graphite-800))` |  |
| `--disabled-foreground` | `--graphite-400 (#627288)` | `color-mix(in srgb, var(--graphite-300) 60%, var(--graphite-400))` |  |
| `--row-hover` | `color-mix(in srgb, var(--graphite-50) 50%, var(--card))` | `rgba(255, 255, 255, 0.04)` |  |
| `--muted` | `#E8EDF3` | `rgba(40, 48, 67, 0.6)` |  |
| `--muted-foreground` | `#5A6A80` | `--graphite-300 (#8898B0)` | 5,1:1 no fundo da página (#F6F7F9) e 5,6:1 no branco |
| `--accent` | `#E8EDF3` | `rgba(40, 48, 67, 0.6)` |  |
| `--accent-foreground` | `--graphite-900 (#131A27)` | `#E4E9F0` |  |
| `--border` | `rgba(19, 26, 39, 0.09)` | `rgba(255, 255, 255, 0.07)` |  |
| `--border-strong` | `rgba(19, 26, 39, 0.16)` | `rgba(255, 255, 255, 0.12)` |  |
| `--success` | `#388459` | `#22C55E` | texto branco atinge 4,5:1 |
| `--success-foreground` | `#FFFFFF` | `--graphite-900 (#131A27)` | texto grafite sobre o verde do escuro: 7,6:1 (o branco dava 2,3:1; como no DS FindLook) |
| `--success-muted` | `rgba(56, 132, 89, 0.1)` | `rgba(34, 197, 94, 0.12)` |  |
| `--success-text` | `#327650` | `--success (#22C55E)` | verde escuro só para texto e ícone sobre fundo claro: 5,0:1 no fundo do Alerta com ação, 5,5:1 no branco |
| `--warning` | `#F0A020` | `#F5B040` | laranja amarelado: só como cor de sinalização; texto sobre ele em grafite (8,1:1), nunca branco (2,2:1) |
| `--warning-foreground` | `--graphite-900 (#131A27)` | igual |  |
| `--warning-muted` | `rgba(240, 160, 32, 0.14)` | `rgba(245, 176, 64, 0.14)` |  |
| `--warning-text` | `#935E0A` | `--warning (#F5B040)` | âmbar escuro só para texto e ícone sobre fundo claro: 5,1:1 no fundo do Alerta com ação, 5,5:1 no branco |
| `--error` | `--crimson-500 (#B82828)` | `--crimson-300 (#E88080)` | carmim 300 no tema escuro: 6,6:1 no card escuro, 6,0:1 no fundo do alerta, 5,0:1 na base do ícone; texto sobre ele em grafite (6,5:1) |
| `--error-foreground` | `#FFFFFF` | `--graphite-900 (#131A27)` |  |
| `--error-muted` | `rgba(184, 40, 40, 0.1)` | `rgba(232, 128, 128, 0.15)` |  |
| `--error-text` | `--crimson-500 (#B82828)` | `--error (#E88080)` |  |
| `--info` | `#3D7CAA` | `#3B82F6` | texto branco atinge 4,5:1 |
| `--info-foreground` | `#FFFFFF` | igual |  |
| `--info-muted` | `rgba(61, 124, 170, 0.1)` | `rgba(59, 130, 246, 0.12)` |  |
| `--info-text` | `#366E97` | `--info (#3B82F6)` | azul escuro só para texto e ícone sobre fundo claro: 5,0:1 no fundo do Alerta com ação, 5,5:1 no branco |
| `--violet` | `#ba69dc` | `#eb6cff` |  |
| `--violet-foreground` | `#FFFFFF` | igual |  |
| `--violet-muted` | `rgba(186, 105, 220, 0.1)` | `rgba(235, 108, 255, 0.12)` |  |
| `--orange` | `#fa9852` | `#ff8833` |  |
| `--orange-foreground` | `#FFFFFF` | igual |  |
| `--orange-muted` | `rgba(250, 152, 82, 0.1)` | `rgba(255, 136, 51, 0.12)` |  |
| `--card` | `#FFFFFF` | `rgba(19, 26, 39, 0.75)` |  |
| `--card-foreground` | `--graphite-900 (#131A27)` | `#E4E9F0` |  |
| `--popover` | `#FFFFFF` | `rgba(19, 26, 39, 0.95)` |  |
| `--popover-foreground` | `--graphite-900 (#131A27)` | `#E4E9F0` |  |
| `--input` | `#B0B8C4` | `--graphite-400 (#627288)` |  |
| `--input-background` | `#FFFFFF` | `rgba(19, 26, 39, 0.6)` |  |
| `--input-fundo` | `#FFFFFF` | `rgba(19, 26, 39, 0.6)` |  |
| `--input-borda` | `#E9E9EC` | `--graphite-700 (#283043)` | borda dos campos no escuro: o mesmo tom suave do claro, 1,35:1 no card |
| `--input-borda-largura` | `2px` | igual |  |
| `--switch-background` | `--graphite-400 (#627288)` | igual | interruptor desligado: trilho 4,9:1 no branco; bolinha branca 4,9:1 no trilho |
| `--ring` | `rgba(212, 77, 77, 0.35)` | `rgba(212, 77, 77, 0.4)` |  |
| `--destructive` | `--crimson-400 (#D44D4D)` | igual |  |
| `--destructive-foreground` | `#FFFFFF` | igual |  |
| `--sobreposicao` | `color-mix(in srgb, var(--graphite-950) 50%, transparent)` | igual |  |
| `--espaco-abaixo-do-cabecalho` | `--space-8 (32px)` | igual |  |
| `--marca-linkedin` | `#0A66C2` | igual |  |
| `--marca-instagram` | `#E1306C` | igual |  |
| `--marca-whatsapp` | `#25D366` | igual |  |
| `--marca-facebook` | `#1877F2` | igual |  |
| `--marca-youtube` | `#FF0000` | igual |  |
| `--marca-tiktok` | `#000000` | `#FFFFFF` |  |
| `--marca-behance` | `#1769FF` | igual |  |
| `--painel-lateral-faixa` | `--graphite-50 (#EDF0F5)` | `--graphite-800 (#1C2333)` |  |
| `--painel-lateral-faixa-vidro` | `color-mix(in srgb, var(--painel-lateral-faixa) 85%, transparent)` | igual |  |
| `--painel-lateral-desfoque` | `12px` | igual |  |

### 3.3 Gráficos

- `--chart-1`: `#D44D4D`
- `--chart-2`: `#F0828B`
- `--chart-3`: `#F2BDC2`
- `--chart-4`: `#D99BA1`
- `--chart-5`: `#BFA0A3`
- `--chart-6`: `#D4D7DC`
- `--chart-7`: `#EBEEF4`
- `--chart-8`: `--chart-7 (#EBEEF4)`
- `--chart-neutral`: `--chart-7 (#EBEEF4)`
- `--chart-grid`: `--graphite-100 (#D6DCE6)` (escuro: `--graphite-800 (#1C2333)`)
- `--chart-seq-1`: `--chart-6 (#D4D7DC)`
- `--chart-seq-1-texto`: `--foreground (#131A27)` (escuro: `--background (#0D1119)`)
- `--chart-seq-2`: `--chart-4 (#D99BA1)`
- `--chart-seq-2-texto`: `--foreground (#131A27)` (escuro: `--background (#0D1119)`)
- `--chart-seq-3`: `--chart-2 (#F0828B)`
- `--chart-seq-3-texto`: `--foreground (#131A27)` (escuro: `--background (#0D1119)`)
- `--chart-seq-4`: `--chart-1 (#D44D4D)`
- `--chart-seq-4-texto`: `--foreground (#131A27)` (escuro: `--background (#0D1119)`)
- `--chart-1-texto`: `--foreground (#131A27)` (escuro: `--background (#0D1119)`)
- `--chart-2-texto`: `--foreground (#131A27)` (escuro: `--background (#0D1119)`)
- `--chart-4-texto`: `--foreground (#131A27)` (escuro: `--background (#0D1119)`)
- `--chart-5-texto`: `--foreground (#131A27)` (escuro: `--background (#0D1119)`)

### 3.4 Menu lateral (sidebar)

- `--sidebar`: `#FFFFFF` (escuro: `rgba(13, 17, 25, 0.97)`)
- `--sidebar-foreground`: `--graphite-900 (#131A27)` (escuro: `#E4E9F0`)
- `--sidebar-primary`: `--crimson-400 (#D44D4D)`
- `--sidebar-primary-foreground`: `#FFFFFF`
- `--sidebar-accent`: `#E8EDF3` (escuro: `rgba(40, 48, 67, 0.6)`)
- `--sidebar-accent-foreground`: `--graphite-900 (#131A27)` (escuro: `#E4E9F0`)
- `--sidebar-border`: `rgba(19, 26, 39, 0.09)` (escuro: `rgba(255, 255, 255, 0.06)`)
- `--sidebar-ring`: `rgba(212, 77, 77, 0.35)` (escuro: `rgba(212, 77, 77, 0.4)`)

### 3.5 Tipografia

- `--font-sans`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- `--font-display`: `'Space Grotesk', 'Plus Jakarta Sans', sans-serif`
- `--font-accent`: `'Fraunces', Georgia, serif`
- `--font-mono`: `'JetBrains Mono', 'Fira Code', monospace`
- `--font-size`: `16px`
- `--font-weight-normal`: `400`
- `--font-weight-medium`: `500`
- `--font-weight-semibold`: `600`
- `--font-weight-bold`: `700`

### 3.6 Raio

- `--radius`: `0.75rem`
- `--radius-full`: `9999px`
- `--radius-xs`: `calc(var(--radius) - 6px)` — classe rounded-xs
- `--radius-sm`: `calc(var(--radius) - 4px)` — classe rounded-sm
- `--radius-md`: `--radius (0.75rem)` — classe rounded-md
- `--radius-lg`: `calc(var(--radius) + 4px)` — classe rounded-lg
- `--radius-xl`: `calc(var(--radius) + 12px)` — classe rounded-xl

### 3.7 Sombras

- `--shadow-xs`: `0 1px 2px rgba(13, 17, 25, 0.05)` (escuro: `0 1px 2px rgba(0, 0, 0, 0.4)`)
- `--shadow-sm`: `0 1px 3px rgba(13, 17, 25, 0.07), 0 2px 6px rgba(13, 17, 25, 0.05)` (escuro: `0 1px 3px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.25)`)
- `--shadow`: `0 2px 6px rgba(13, 17, 25, 0.07), 0 6px 20px rgba(13, 17, 25, 0.05)` (escuro: `0 2px 8px rgba(0, 0, 0, 0.4), 0 8px 24px rgba(0, 0, 0, 0.25)`)
- `--shadow-md`: `0 4px 12px rgba(13, 17, 25, 0.08), 0 12px 36px rgba(13, 17, 25, 0.06)` (escuro: `0 4px 16px rgba(0, 0, 0, 0.45), 0 16px 48px rgba(0, 0, 0, 0.30)`)
- `--shadow-lg`: `0 8px 24px rgba(13, 17, 25, 0.09), 0 24px 64px rgba(13, 17, 25, 0.07)` (escuro: `0 8px 32px rgba(0, 0, 0, 0.50), 0 32px 80px rgba(0, 0, 0, 0.35)`)
- `--shadow-xl`: `0 16px 48px rgba(13, 17, 25, 0.10), 0 40px 96px rgba(13, 17, 25, 0.08)` (escuro: `0 16px 64px rgba(0, 0, 0, 0.55), 0 48px 100px rgba(0, 0, 0, 0.40)`)
- `--shadow-suave`: `0 10px 30px -5px color-mix(in srgb, var(--graphite-950) 4%, transparent), 0 4px 12px -2px color-mix(in srgb, var(--graphite-950) 2%, transparent)` (escuro: `0 10px 30px -5px rgba(0, 0, 0, 0.45), 0 4px 12px -2px rgba(0, 0, 0, 0.3)`)

### 3.8 Espaçamento, grid e larguras

- `--space-1`: `4px`
- `--space-2`: `8px`
- `--space-3`: `12px`
- `--space-4`: `16px`
- `--space-5`: `20px`
- `--space-6`: `24px`
- `--space-8`: `32px`
- `--space-10`: `40px`
- `--space-12`: `48px`
- `--space-16`: `64px`
- `--space-20`: `80px`
- `--space-24`: `96px`
- `--grid-columns`: `4`
- `--grid-margin`: `16px`
- `--grid-gutter`: `16px`
- `--content-reading`: `768px`
- `--content-default`: `1152px`
- `--content-wide`: `1280px`
- `--section-space`: `64px`
- `--section-space-hero`: `96px`

### 3.9 Movimento

- `--duration-instant`: `80ms`
- `--duration-fast`: `150ms`
- `--duration-normal`: `250ms`
- `--duration-slow`: `400ms`
- `--duration-xslow`: `600ms`
- `--ease-out`: `cubic-bezier(0, 0, 0.58, 1)`
- `--ease-in`: `cubic-bezier(0.42, 0, 1, 1)`
- `--ease-in-out`: `cubic-bezier(0.42, 0, 0.58, 1)`
- `--ease-snappy`: `cubic-bezier(0.16, 1, 0.3, 1)`
- `--ease-back`: `cubic-bezier(0.34, 1.56, 0.64, 1)`

### 3.10 Escala tipográfica (estilos base)

| Elemento | Tamanho | Peso | Altura da linha |
|---|---|---|---|
| `html` | var(--font-size) | — | — |
| `h1` | var(--text-h1) | var(--font-weight-bold) | 1.15 |
| `h2` | var(--text-h2) | var(--font-weight-bold) | 1.2 |
| `h3` | var(--text-h3) | var(--font-weight-semibold) | 1.3 |
| `h4` | var(--text-h4) | var(--font-weight-semibold) | 1.4 |
| `h5` | var(--text-subtitle) | var(--font-weight-semibold) | 1.4 |
| `h6` | var(--text-body) | var(--font-weight-semibold) | 1.5 |
| `label` | var(--text-body-sm) | var(--font-weight-medium) | 1.5 |
| `button` | — | var(--font-weight-semibold) | 1.5 |
| `input, textarea, select` | var(--text-body) | var(--font-weight-normal) | — |

## 4. Regras de uso

Regras documentadas no site. Antes de montar uma tela, leia as que valem para ela.

- **Hierarquia de ações: principal, secundária e terciária** — Usabilidade › Hierarquia de ações (`usability#ux-hierarchy`) · [src/app/components/showcase/UsabilityShowcase.tsx:286](src/app/components/showcase/UsabilityShowcase.tsx#L286)
- **Como escolher o card: pelo fundo, com borda ou com sombra** — Cards › Como escolher (`cards#card-escolher`) · [src/app/components/showcase/CardShowcase.tsx:527](src/app/components/showcase/CardShowcase.tsx#L527)
- **Card: borda, sombra e raio** — Cards › Borda, sombra e raio (`cards#card-layout`) · [src/app/components/showcase/CardShowcase.tsx:610](src/app/components/showcase/CardShowcase.tsx#L610)
- **Card: o que evitar** — Cards › O que evitar (`cards#card-guidelines`) · [src/app/components/showcase/CardShowcase.tsx:1280](src/app/components/showcase/CardShowcase.tsx#L1280)
- **Alertas: tipos e quando usar cada um** — Feedback › Alertas (`feedback#alerts`) · [src/app/components/showcase/FeedbackShowcase.tsx:198](src/app/components/showcase/FeedbackShowcase.tsx#L198)
- **Alerta com ação: ações sempre embaixo do texto** — Feedback › Alerta com ação (`feedback#alerta-com-acao`) · [src/app/components/showcase/FeedbackShowcase.tsx:488](src/app/components/showcase/FeedbackShowcase.tsx#L488)
- **Grid de colunas: 4, 8 e 12 colunas por tela** — Grid e espaçamento › Grid de colunas (`grid#grid-colunas`) · [src/app/components/showcase/GridShowcase.tsx:143](src/app/components/showcase/GridShowcase.tsx#L143)
- **Grid e espaçamento: como usar** — Grid e espaçamento › Como usar (`grid#grid-uso`) · [src/app/components/showcase/GridShowcase.tsx:244](src/app/components/showcase/GridShowcase.tsx#L244)
- **Grid e espaçamento: o que evitar** — Grid e espaçamento › O que evitar (`grid#grid-evitar`) · [src/app/components/showcase/GridShowcase.tsx:287](src/app/components/showcase/GridShowcase.tsx#L287)
- **Contraste mínimo (WCAG 2.2 AA)** — Acessibilidade › Contraste (`accessibility#a11y-contrast`) · [src/app/components/showcase/AccessibilityShowcase.tsx:445](src/app/components/showcase/AccessibilityShowcase.tsx#L445)
- **Respeitar a preferência por menos movimento** — Acessibilidade › Motion (`accessibility#a11y-motion`) · [src/app/components/showcase/AccessibilityShowcase.tsx:547](src/app/components/showcase/AccessibilityShowcase.tsx#L547)
- **Durações e curvas oficiais de movimento** — Motion Design › Tokens de movimento (`motion#motion-tokens`) · [src/app/components/showcase/MotionShowcase.tsx:1034](src/app/components/showcase/MotionShowcase.tsx#L1034)
- **Ações destrutivas: confirmação e desfazer** — Usabilidade › Ações destrutivas (`usability#ux-destructive`) · [src/app/components/showcase/UsabilityShowcase.tsx:378](src/app/components/showcase/UsabilityShowcase.tsx#L378)
- **Gráficos: como escolher** — Gráficos › Como escolher (`graficos#graficos-escolher`) · [src/app/components/showcase/GraficosShowcase.tsx:862](src/app/components/showcase/GraficosShowcase.tsx#L862)
- **Gráficos: cores e ordem dos tons** — Gráficos › Cores dos gráficos (`graficos#graficos-cores`) · [src/app/components/showcase/GraficosShowcase.tsx:546](src/app/components/showcase/GraficosShowcase.tsx#L546)
- **Escrita: princípios** — Tom de voz e UX writing › Princípios (`voice#escrita-principios`) · [src/app/components/showcase/VoiceShowcase.tsx:105](src/app/components/showcase/VoiceShowcase.tsx#L105)

Regras de trabalho do repositório: [`CLAUDE.md`](CLAUDE.md), [`guidelines/Guidelines.md`](guidelines/Guidelines.md), [`propostas/README.md`](propostas/README.md).

Outras seções de uso, cuidados e checklists:

- Identidade de marca › Uso do símbolo (`brand#brand-symbol-usage`)
- Identidade de marca › Regras de uso (`brand#brand-rules`)
- Design Tokens › As três camadas (`tokens#tokens-hierarchy`)
- Usabilidade › Revisão rápida (`usability#ux-checklist`)
- Acessibilidade › Checklist (`accessibility#a11y-checklist`)
- Cards › O que evitar (`cards#card-evitar`)
- Painel lateral › Uso (`sidepanel#sidepanel-usage`)
- Etapas (Stepper) › Uso (`stepper#stepper-usage`)
- Linha do tempo › Uso (`timeline#timeline-usage`)

## 5. Propostas de componente

Peças novas pedidas por um produto, no processo de [`propostas/README.md`](propostas/README.md).

| Proposta | Componente | Status |
|---|---|---|
| [Agenda do mês](propostas/2026-11-27-agenda-do-mes.md) | `AgendaDoMes em src/app/components/ui/agenda-do-mes.tsx` | proposta |
| [Alerta por tom](propostas/2026-11-27-alerta-tom.md) | `Alert (prop tom) em src/app/components/ui/alert.tsx` | proposta |
| [Barra de composição](propostas/2026-11-27-barra-de-composicao.md) | `BarraDeComposicao em src/app/components/ui/barra-de-composicao.tsx` | proposta |
| [Barra de números](propostas/2026-11-27-barra-de-numeros.md) | `BarraDeNumeros em src/app/components/ui/barra-de-numeros.tsx` | proposta |
| [Botão de envio e exclusão em contorno](propostas/2026-11-27-botao-de-envio.md) | `BotaoDeEnvio, Button variant="exclusao-contorno" em src/app/components/ui/botao-de-envio.tsx, src/app/components/ui/button.tsx` | proposta |
| [Cabeçalho do site](propostas/2026-11-27-cabecalho-do-site.md) | `CabecalhoDoSite em src/app/components/ui/cabecalho-do-site.tsx` | proposta |
| [Caixa de entrada](propostas/2026-11-27-caixa-de-entrada.md) | `CaixaDeEntrada em src/app/components/ui/caixa-de-entrada.tsx` | proposta |
| [Campo de busca e campo copiável](propostas/2026-11-27-campo-de-busca-e-copiavel.md) | `CampoDeBusca, CampoCopiavel em src/app/components/ui/campo-de-busca.tsx, src/app/components/ui/campo-copiavel.tsx` | proposta |
| [Campo de vários e-mails](propostas/2026-11-27-campo-de-emails.md) | `CampoDeEmails em src/app/components/ui/campo-de-emails.tsx` | proposta |
| [CampoDeEndereco (endereço com sugestões)](propostas/2026-11-27-campo-de-endereco.md) | `CampoDeEndereco, buscaNoPhoton, enderecoDoPhoton, textoDaSugestao em src/app/components/ui/campo-de-endereco.tsx (mesmo arquivo nos dois DS)` | proposta |
| [Campo de horário](propostas/2026-11-27-campo-de-horario.md) | `CampoDeHorario em src/app/components/ui/campo-de-horario.tsx` | proposta |
| [Campo, CampoDeEmail, CampoEstadoCidade e máscaras](propostas/2026-11-27-campo.md) | `Campo, GradeDeCampos, MensagemDeErro, ResumoDeErros, CampoDeTelefone, CampoDeCnpj, mascaraTelefone, mascaraCnpj, cnpjValido, CampoDeEmail, CampoEstadoCidade em src/app/components/ui/campo.tsx, src/app/components/ui/campo-de-email.tsx, src/app/components/ui/campo-estado-cidade.tsx` | proposta |
| [Card de artigo](propostas/2026-11-27-card-de-artigo.md) | `CardDeArtigo em src/app/components/ui/card-de-artigo.tsx` | proposta |
| [Card de depoimento](propostas/2026-11-27-card-de-depoimento.md) | `CardDeDepoimento em src/app/components/ui/card-de-depoimento.tsx` | proposta |
| [Card de navegação](propostas/2026-11-27-card-de-navegacao.md) | `CardDeNavegacao em src/app/components/ui/card-de-navegacao.tsx` | proposta |
| [Cartão de escolha](propostas/2026-11-27-cartao-de-escolha.md) | `GrupoDeCartoesDeEscolha, CartaoDeEscolha, BrilhoDeSelecionado, molduraDoSelecionavel em src/app/components/ui/cartao-de-escolha.tsx, src/app/components/ui/shine-border.tsx` | proposta |
| [Cartão flutuante](propostas/2026-11-27-cartao-flutuante.md) | `CartaoFlutuante em src/app/components/ui/cartao-flutuante.tsx` | proposta |
| [Chip de estado](propostas/2026-11-27-chip-de-estado.md) | `ChipDeEstado em src/app/components/ui/chip-de-estado.tsx` | proposta |
| [Chip filtrável](propostas/2026-11-27-chip-filtravel.md) | `ChipFiltravel, GrupoDeChipsFiltraveis em src/app/components/ui/chip-filtravel.tsx` | proposta |
| [Citação](propostas/2026-11-27-citacao.md) | `Citacao em src/app/components/ui/citacao.tsx` | proposta |
| [Consistência entre os dois design systems](propostas/2026-11-27-consistencia-entre-ds.md) | — | proposta |
| [Conversa](propostas/2026-11-27-conversa.md) | `Conversa, BalaoDaConversa, SeparadorDaConversa, IndicadorDeDigitacao em src/app/components/ui/conversa.tsx` | proposta |
| [Estado vazio, estado final e página de erro](propostas/2026-11-27-estado-vazio.md) | `EstadoVazio, EstadoFinal, PaginaDeErro em src/app/components/ui/estado-vazio.tsx` | proposta |
| [Faixa de logos](propostas/2026-11-27-faixa-de-logos.md) | `FaixaDeLogos em src/app/components/ui/faixa-de-logos.tsx` | proposta |
| [Link Saiba mais](propostas/2026-11-27-link-saiba-mais.md) | `LinkSaibaMais em src/app/components/ui/link-saiba-mais.tsx` | proposta |
| [Links: LinkPularConteudo, LinkDeTexto e LinkDeVoltar](propostas/2026-11-27-links.md) | `src/app/components/ui/links.tsx (o mesmo arquivo e a mesma API do DS FindLook)` | proposta |
| [Lista de pilares](propostas/2026-11-27-lista-de-pilares.md) | `ListaDePilares em src/app/components/ui/lista-de-pilares.tsx` | proposta |
| [Logo](propostas/2026-11-27-logo.md) | `Logo em src/app/components/ui/logo.tsx` | proposta |
| [Luzes difusas](propostas/2026-11-27-luzes-difusas.md) | `LuzesDifusas em src/app/components/ui/luzes-difusas.tsx` | proposta |
| [Moldura de conta](propostas/2026-11-27-moldura-de-conta.md) | `MolduraDeConta em src/app/components/ui/moldura-de-conta.tsx` | proposta |
| [Peças do painel: casca, cabeçalho da página, card de indicador e ícone com base](propostas/2026-11-27-pecas-do-painel.md) | `MenuLateralProvider, MenuLateral, TopoDoMenu, BotaoRecolherMenu, NavDoMenu, ItemDoMenu, GrupoDoMenu, BarraSuperiorDoPainel, BotaoDeNotificacoes, GatilhoDaConta, AvatarPainel, ContadorDoPainel, CampoDeBuscaGlobal, CardDeAjuda em src/app/components/ui/painel-shell.tsx; CabecalhoDaPagina em src/app/components/ui/painel-cabecalho.tsx; IconeComBase, CardIndicador, CardComCabecalho, DivisorSuave, LinkVerTudo, Variacao, Explicacao em src/app/components/ui/painel-dados.tsx` | proposta |
| [Pílula de ação](propostas/2026-11-27-pilula-de-acao.md) | `PilulaDeAcao em src/app/components/ui/pilula-de-acao.tsx` | proposta |
| [Prosa](propostas/2026-11-27-prosa.md) | `Prosa em src/app/components/ui/prosa.tsx` | proposta |
| [Quadro](propostas/2026-11-27-quadro.md) | `Quadro em src/app/components/ui/quadro.tsx` | proposta |
| [Simulação em etapas](propostas/2026-11-27-simulacao.md) | `Simulacao em src/app/components/ui/simulacao.tsx` | proposta |
| [Stepper e cadastro em etapas](propostas/2026-11-27-stepper-e-cadastro-em-etapas.md) | `Stepper, MolduraDoCadastro, EtapaDoCadastro, BarraDaEtapa, LateralDaEtapa, ListaDeRevisao, BlocoDeRevisao, LinhaDeDado, CampoDoCadastro em src/app/components/ui/stepper.tsx, src/app/components/ui/cadastro-em-etapas.tsx` | proposta |
| [Tabela adaptável](propostas/2026-11-27-tabela-adaptavel.md) | `TabelaAdaptavel em src/app/components/ui/tabela-adaptavel.tsx` | proposta |
| [Tokens: sobreposição, raio de pílula, variante de toque e escala de texto](propostas/2026-11-27-tokens-sobreposicao-raio-toque-texto.md) | `tokens em src/styles/theme.css` | proposta |
| [A ação no card (AcoesDoCard) e o botão de ações (BotaoDeAcoes)](propostas/2026-11-28-acao-no-card-e-botao-de-acoes.md) | — | proposta |
| [Alternador compacto](propostas/2026-11-28-alternador-compacto.md) | `AlternadorCompacto em src/app/components/ui/alternador-compacto.tsx (o mesmo arquivo nos dois DS)` | proposta |
| [Barras com link por linha](propostas/2026-11-28-barras-com-link.md) | `BarrasOrdenadas (graficos-inteligencia.tsx, nos dois DS) e BarrasHorizontais (graficos.tsx, só no FindLook): href/onClick por item e comoLink` | proposta |
| [Benefícios dos dois lados](propostas/2026-11-28-beneficios-dos-dois-lados.md) | `BeneficiosDosDoisLados em src/app/components/ui/beneficios-dos-dois-lados.tsx (o mesmo arquivo nos dois DS); classes .ds-beneficios-lados em src/styles/theme.css (bloco @ds-css-puro:beneficios-dos-dois-lados, igual nos dois DS)` | proposta (prévia aprovada pela dona do produto em 28/11/2026; publicação com o "sim" dela) |
| [Botão do WhatsApp nos dois DS](propostas/2026-11-28-botao-whatsapp.md) | `BotaoWhatsApp, IconeWhatsApp, linkWhatsApp, htmlDoBotaoWhatsApp em src/app/components/ui/botao-whatsapp.tsx. Mesma API nos dois DS; os arquivos só diferem no bloco dos valores padrão (número e mensagem do estúdio no DM; sem número no FindLook).` | pedido da dona do produto (28/11/2026): "O botão do WhatsApp também já está nos botões das redes sociais no design system; precisa estar em ambos os DS." |
| [Caixa de consentimento](propostas/2026-11-28-caixa-de-consentimento.md) | `CaixaDeConsentimento em src/app/components/ui/caixa-de-consentimento.tsx (mesmo arquivo e API no DS FindLook)` | aprovada (dona do produto, 28/11/2026; publicação com o "sim" dela) |
| [Calendário no react-day-picker 9](propostas/2026-11-28-calendario-v9.md) | `Calendar em src/app/components/ui/calendar.tsx` | proposta |
| [Card de depoimento (padrão dos dois DS)](propostas/2026-11-28-card-de-depoimento.md) | `CardDeDepoimento em src/app/components/ui/card-de-depoimento.tsx (arquivo idêntico nos dois DS); Avaliacao (ui/avaliacao.tsx) agora também no DS Dani Moscatelli, idêntica` | decisão da dona do produto (28/11/2026): "Use o componente de depoimento do Design System … leve o componente de depoimento para o FindLook, adaptado para feedbacks de clientes que usaram a plataforma." |
| [Card de publicação](propostas/2026-11-28-card-de-publicacao.md) | `CardDePublicacao e htmlDoCardDePublicacao em src/app/components/ui/card-de-publicacao.tsx; CardDeArtigo (ui/card-de-artigo.tsx) passa a ser o mesmo card com "Ler artigo"` | proposta |
| [Card de rede social (só no DS Dani Moscatelli)](propostas/2026-11-28-card-de-rede-social.md) | `CardDeRedeSocial, htmlDoCardDeRedeSocial em src/app/components/ui/card-de-rede-social.tsx` | pedido da dona do produto (28/11/2026): "Esse componente entra apenas no Dani Moscatelli, na área de componentes de redes sociais. Porém esse componente está precisando ser enquadrado nos espaçamentos internos do padrão dos cards." |
| [Confete](propostas/2026-11-28-confete.md) | `Confete, dispararConfete e EstadoFinal comemorar em src/app/components/ui/confete.tsx` | proposta |
| [Diagrama do ecossistema](propostas/2026-11-28-diagrama-de-ecossistema.md) | `DiagramaDeEcossistema em src/app/components/ui/diagrama-de-ecossistema.tsx` | proposta |
| [Escala de notas](propostas/2026-11-28-escala-de-notas.md) | `EscalaDeNotas e GrupoDeEscalas em src/app/components/ui/escala-de-notas.tsx` | proposta |
| [Escolha ordenada](propostas/2026-11-28-escolha-ordenada.md) | `EscolhaOrdenada (e proximaOrdem) em src/app/components/ui/escolha-ordenada.tsx` | proposta |
| [Etiquetas "Online" e "Offline" com bolinha](propostas/2026-11-28-etiqueta-no-ar.md) | `ChipDeEstado, nova prop ponto em src/app/components/ui/chip-de-estado.tsx (mesma API no DS FindLook)` | aprovada (decisões da dona do produto, 28 e 29/11/2026) |
| [Grade de miniaturas](propostas/2026-11-28-grade-de-miniaturas.md) | `GradeDeMiniaturas em src/app/components/ui/grade-de-miniaturas.tsx` | proposta |
| [Ícone com base: três estados (desabilitado, informativo, clicável)](propostas/2026-11-28-icone-com-base-tres-estados.md) | `IconeComBase em src/app/components/ui/painel-dados.tsx (bloco igual nos dois DS; só os tamanhos mudam de um DS para o outro)` | decisão da dona do produto (28/11/2026) |
| [ImageUpload enviando e com iniciais](propostas/2026-11-28-image-upload-ocupado.md) | `ImageUpload (ocupado, textoOcupado, iniciais) em src/app/components/ui/upload.tsx` | proposta |
| [Item marcável](propostas/2026-11-28-item-marcavel.md) | `ItemMarcavel e ListaMarcavel em src/app/components/ui/item-marcavel.tsx` | proposta |
| [Fechar das janelas, busca de comandos, cabeçalho sem itens e nome do arquivo no recorte](propostas/2026-11-28-janela-busca-cabecalho-recorte.md) | `DialogContent (ui/dialog.tsx), CommandDialog (ui/command.tsx), CabecalhoDoSite (ui/cabecalho-do-site.tsx), RecorteDeFoto (ui/recorte-de-foto.tsx)` | proposta |
| [Link de rede social](propostas/2026-11-28-link-de-rede-social.md) | — | aprovado (dona do produto, 28/11/2026; publicação com o "sim" dela) |
| [Lista de passos](propostas/2026-11-28-lista-de-passos.md) | `ListaDePassos, PassoDaLista e NumeroDoPasso em src/app/components/ui/lista-de-passos.tsx` | proposta |
| [Menu da conta](propostas/2026-11-28-menu-da-conta.md) | — | aprovada (pedido da dona do produto, 28/11/2026) |
| [Campo de exemplo na simulação](propostas/2026-11-28-mock-de-campo.md) | `MockDeCampo (e useCenaAtiva) em src/app/components/ui/simulacao.tsx` | proposta |
| [Navegação de landing page](propostas/2026-11-28-navegacao-landing.md) | `HeroComAba e AbaSaibaMais (ui/hero-com-aba.tsx), Parallax (ui/parallax.tsx), MenuDeAncoras e useSecaoAtiva (ui/menu-de-ancoras.tsx), ProgressoDeLeitura (ui/progresso-de-leitura.tsx), SecaoFixa (ui/secao-fixa.tsx); CurvaSecao passa a usar a classe .ds-curva-secao; classes de CSS puro no bloco @ds-css-puro:navegacao-landing do src/styles/theme.css` | em revisão |
| [Página 404 padrão e espaço abaixo do cabeçalho](propostas/2026-11-28-pagina-404-padrao.md) | `PaginaDeErro (nova variante moldura="card") em src/app/components/ui/estado-vazio.tsx; token --espaco-abaixo-do-cabecalho e classe .ds-abaixo-do-cabecalho em src/styles/theme.css` | aprovada (decisões da dona do produto de 28/11/2026; publicação com o "sim" dela) |
| [Pílula de destaque](propostas/2026-11-28-pilula-de-destaque.md) | — | aprovada (dona do produto, 28/11/2026; prévia `mock-pilulas/pilulas.png`, linha "Proposta") |
| [Quadro com link esticado](propostas/2026-11-28-quadro-link-esticado.md) | `Quadro em src/app/components/ui/quadro.tsx` | proposta |
| [Recorte de foto](propostas/2026-11-28-recorte-de-foto.md) | `RecorteDeFoto em src/app/components/ui/recorte-de-foto.tsx` | proposta |
| [Seletor de etapa](propostas/2026-11-28-seletor-de-etapa.md) | `SeletorDeEtapa em src/app/components/ui/seletor-de-etapa.tsx` | proposta |
| [Linha atual na tabela adaptável](propostas/2026-11-28-tabela-linha-atual.md) | `TabelaAdaptavel (linhaAtual) em src/app/components/ui/tabela-adaptavel.tsx` | proposta |
| [Campo com botão (inscrição por e-mail) e botão suave](propostas/2026-11-29-campo-com-botao.md) | — | aprovada (dona do produto, 29/11/2026: "Opção B" do modelo `notificar/campo-com-botao.png`) |
| [Tipos de etiqueta](propostas/2026-11-29-tipos-de-etiqueta.md) | — | decidida pela dona do produto (28 e 29/11/2026); prévia para aprovação: `etiquetas/visao-geral-dm.png` da pasta de trabalho |
| [Aviso do WhatsApp no modelo dos balões do DS](propostas/2026-11-30-aviso-whatsapp.md) | — | aprovada (dona do produto, 30/11/2026) |
| [Busca do site do design system: a correspondência exata primeiro](propostas/2026-11-30-busca-do-site.md) | — | implementada no branch, aguardando o "sim" da dona do produto |
| [Cabeçalho da página (CabecalhoDaPagina e AbasDaPagina)](propostas/2026-11-30-cabecalho-da-pagina.md) | — | proposta |
| [Card com luz](propostas/2026-11-30-card-com-luz.md) | — | proposta (decisão da dona do produto em 30/11/2026; publicação com o "sim" dela) |
| [Card de convite (só no DS Dani Moscatelli)](propostas/2026-11-30-card-de-convite.md) | `CardDeConvite em src/app/components/ui/card-de-convite.tsx (e htmlDoCardDeConvite para HTML puro)` | proposta (pedido da dona do produto, 30/11/2026: "O tipo do card 'Programa Projeto Piloto' tem que ser no mesmo tipo do card 'Seja Parceiro'."). Publicação com o "sim" dela. |
| [Card de depoimento: borda animada, aspas em cinza, mesma altura e cargo em até duas linhas](propostas/2026-11-30-card-de-depoimento-borda-e-altura.md) | `CardDeDepoimento em src/app/components/ui/card-de-depoimento.tsx (arquivo idêntico nos dois DS); classes .ds-card-depoimento no bloco @ds-css-puro do theme.css (igual nos dois DS).` | decisão da dona do produto (30/11/2026): "Era para o card de depoimento ter uma borda animada no hover e o ícone 'aspas' do canto inferior esquerdo ser cinza. E tem que ter uma regra: os cards sempre têm a mesma altura, que é definida a partir do comentário maior, desta forma não fica um card menor e outro maior. E o cargo da pessoa é sempre no máximo uma linha, aplicando reticências se ultrapassar." Depois, ela confirmou a posição das aspas: "É canto superior esquerdo". Correção de 01/12/2026: "Vamos deixar o cargo da pessoa em 2 linhas com reticências aplicado, porém não tem necessidade de mostrar um tooltip com o cargo completo." |
| [Card de resultado e resumo de resultado](propostas/2026-11-30-card-de-resultado.md) | — | aprovada (dona do produto, 30/11/2026: "Modelo A" do modelo `resumo/opcoes-resumo.png`) |
| [Pilares no modelo do site (só no DS Dani Moscatelli)](propostas/2026-11-30-pilares-modelo-do-site.md) | `ListaDePilares em src/app/components/ui/lista-de-pilares.tsx (refeito)` | decisão da dona do produto (30/11/2026): "no site ainda é diferente e eu quero que o modelo siga o do site que tem animação"; e, no mesmo dia: "Eu queria que o ícone ficasse dentro de um círculo que só tem contorno... aí quando a animação passa o círculo fica com fundo rosa, depois volta a ficar só o contorno"; revisão do mesmo dia: "Quero que a animação do círculo do ícone seja igual à animação do círculo menor, ou seja, ele acende por fora ao invés de ficar preenchido." Publicação com o "sim" dela. |
| [Sincronia com a publicação conjunta do FindLook (30/11/2026)](propostas/2026-11-30-sincronia-publicacao-conjunta.md) | — | sem status |
| [Tooltip do menu da conta, "Mais ações", ícone sobre vidro e um balão por vez](propostas/2026-11-30-tooltip-menu-da-conta.md) | `MenuDaConta em src/app/components/ui/menu-da-conta.tsx · BotaoDeAcoes em src/app/components/ui/botao-de-acoes.tsx · IconeComBase (tom vidro) em src/app/components/ui/painel-dados.tsx · TooltipInformacional em src/app/components/ui/tooltip-informacional.tsx` | em revisão |
| [Tooltips: um padrão só (cinco tipos), motivo do botão desabilitado e mensagem abaixo](propostas/2026-11-30-tooltips.md) | — | aprovada (dona do produto, 29 e 30/11/2026: modelo `tooltip-modelo/tooltips-modelo.png` e as decisões do botão cinza e da mensagem abaixo) |
| [Mais ações (BotaoMaisAcoes e JanelaDeAcoes)](propostas/2026-12-01-mais-acoes.md) | — | proposta |
| [Etapas (Stepper): padronização e quatro modelos](propostas/2026-12-01-stepper-modelos.md) | `Stepper (variantes abas, icones, barra, vertical), StepperAcordeao em src/app/components/ui/stepper.tsx; MolduraDoCadastro e BarraDaEtapa em src/app/components/ui/cadastro-em-etapas.tsx` | proposta |
| [Trilha (breadcrumb)](propostas/2026-12-01-trilha.md) | `Trilha em src/app/components/ui/breadcrumb.tsx (o mesmo código nos dois DS), sobre as peças do Breadcrumb que já existiam` | proposta |
| [Ações do card: links no celular](propostas/2026-12-10-acoes-em-link.md) | `AcoesDoCard (nova prop linksNoCelular) e o novo LinkDaAcao, em src/app/components/ui/acoes-do-card.tsx; classes .ds-acoes-do-card-links (+ __largo, __estreito) no theme.css (bloco @ds-css-puro:cards-acao)` | proposta |
| [Alerta: "x" opcional e tamanho compacto](propostas/2026-12-10-alerta-compacto-e-fechar.md) | `Alert em src/app/components/ui/alert.tsx (novas props onFechar, rotuloFechar e tamanho)` | proposta |
| [Alerta revisado: cores, ícone, acordeão e Alerta com ação](propostas/2026-12-11-alerta-revisao.md) | `Alert em src/app/components/ui/alert.tsx e AlertaComAcao (com BotaoDoAlerta e LinkDoAlerta) em src/app/components/ui/alerta-com-acao.tsx` | proposta |
| [Aviso temporário (toast) redesenhado](propostas/2026-12-11-aviso-temporario.md) | `Toaster em src/app/components/ui/sonner.tsx (com toast de "sonner")` | proposta |
| [Nota](propostas/2026-12-11-nota.md) | `Nota em src/app/components/ui/nota.tsx` | proposta |
| [Sem viúvas (12/12/2026)](propostas/2026-12-12-sem-viuvas.md) | — | sem status |
| [Sobreposição (Janelas e folhas)](propostas/2026-12-12-sobreposicao.md) | `Sobreposicao e partes em src/app/components/ui/sobreposicao.tsx` | em revisão |

## 6. Páginas e âncoras do site

- **Início** (`overview`): `whats-new` Novidades · `home-explore` Tudo no sistema
- **Primeiros passos** (`get-started`): `gs-overview` O que é o Design System Dani Moscatelli? · `gs-structure` Usando o sistema · `gs-design` Design · `gs-develop` Desenvolvimento
- **Princípios de design** (`principles`)
- **Desenvolvimento** (`develop`): `dev-catalogo` Consulte o catálogo antes de montar qualquer peça · `dev-announcements` As últimas do desenvolvimento · `dev-platforms` Plataformas · `dev-setup` Como os tokens são definidos no código · `dev-reference` Referência de tokens · `dev-workflow` Mantendo design e código em sincronia · `dev-ai` Construindo com IA
- **Identidade de marca** (`brand`): `brand` · `brand-logo-vertical` Logo vertical · `brand-logo-horizontal` Logo horizontal · `brand-symbol` Símbolo / Ícone · `brand-symbol-usage` Uso do símbolo · `brand-responsive` Responsividade · `brand-backgrounds` Aplicação em fundos · `brand-colors` Paleta da marca · `brand-typography` Tipografia · `brand-rules` Regras de uso · `brand-clearspace` Área de respiro
- **Fundamentos** (`colors`): `colors` Paleta de cores · `typography` Tipografia · `spacing` · `radius` Raio · `shadows` Sombras · `colors-tokens` Tokens
- **Grid e espaçamento** (`grid`): `grid-visao` Visão geral · `grid-escala` Escala de espaçamento · `grid-colunas` Grid de colunas · `grid-larguras` Larguras máximas · `grid-ritmo` Ritmo vertical · `grid-cabecalho` Espaço abaixo do cabeçalho · `grid-uso` Como usar · `grid-evitar` O que evitar · `grid-tokens` Tokens
- **Design Tokens** (`tokens`): `tokens-intro` O que são tokens · `tokens-hierarchy` As três camadas · `tokens-design` Guia para designers · `tokens-ia` IA e tokens · `tokens-bridge` Mapeamento Design ↔ Dev · `tokens-definition` Implementação em código
- **Integração** (`integration`)
- **Usabilidade** (`usability`): `ux-principles` Princípios · `ux-hierarchy` Hierarquia de ações · `ux-targets` Tamanho de alvo · `ux-feedback` Status do sistema · `ux-states` Estados de conteúdo · `ux-errors` Erros e microcopy · `ux-destructive` Ações destrutivas · `ux-checklist` Revisão rápida
- **Tom de voz e UX writing** (`voice`): `escrita-principios` Princípios · `escrita-tipos` Tipos de informação
- **Acessibilidade** (`accessibility`): `a11y-principles` Princípios · `a11y-contrast` Contraste · `a11y-focus` Foco · `a11y-keyboard` Teclado · `a11y-forms` Formulários e rótulos · `a11y-structure` Estrutura e ARIA · `a11y-motion` Motion · `a11y-checklist` Checklist
- **Fundos** (`backgrounds`): `gradient-anim-bg` Gradiente animado · `canvas-reveal-bg` · `vortex-bg` Vórtice · `bg-lines-bg` Linhas de fundo · `doodle-bg` Textura doodle · `section-backgrounds` Guia de composição · `backgrounds-tokens` Tokens
- **Motion Design** (`motion`): `enter-presets` Presets de entrada e saída · `easing` Referência de easing · `spring` Física de mola · `stagger` Stagger e sequências · `hover` Interações de hover · `micro` Microinterações · `loaders` Loaders e progresso · `layout` Transições de layout · `motion-tokens` Tokens de movimento · `marquee` Marquee · `animated-list` Lista animada · `orbiting-circles` Círculos orbitais · `wobble-card` Card com wobble · `shine-border` Shine Border
- **Templates** (`templates`): `template-painel` Painel · `template-painel-pecas` Peças do painel · `template-icone-com-base` Ícone com base · `template-dashboard` Dashboard · `template-settings` Configurações · `template-auth` Autenticação · `template-team` Equipe · `template-inbox` Caixa de entrada · `template-pricing` Preços · `template-contact` Contato · `template-landing` Landing page · `templates-tokens` Tokens
- **Catálogo de componentes** (`catalogo`): `catalogo-lista` Todos os componentes
- **Botões** (`buttons`): `buttons` Variantes de botão · `botao-suave` Botão suave · `segmented` Controle segmentado · `alternador-compacto` Alternador compacto · `buttons-tokens` Tokens · `botao-quebra` Texto do botão: uma linha · `mais-acoes` Mais ações
- **Cards** (`cards`): `card-escolher` Como escolher · `card-solido` Card sólido · `card-anatomy` Anatomia do card · `card-fundos` Por fundo · `card-layout` Borda, sombra e raio · `card-orientacao` Vertical e horizontal · `card-mesma-altura` Mesma altura ou um por linha · `card-actions` Botões em cards · `card-ia` Arquitetura de informação · `card-states` Estados · `card-animacao` Animação · `card-shine` Shine Border · `card-nested` Cards aninhados · `card-partner` Card de convite ao parceiro · `card-vidro` Card de vidro · `card-glass` Vidro: acabamentos · `card-glass-fundos` Vidro por fundo · `card-glass-conteudo` Vidro com conteúdo · `card-testar` Testar o vidro · `card-glass-teste` Testar o vidro · `card-evitar` O que evitar · `card-guidelines` O que evitar · `card-accessibility` Acessibilidade do card · `card-tokens` Tokens de card · `card-acao` A ação no card · `card-publicacao` Card de publicação
- **Gráficos** (`graficos`): `graficos-catalogo` Catálogo completo · `graficos-catalogo-comparacao` · `graficos-catalogo-tempo` · `graficos-catalogo-composicao` · `graficos-catalogo-relacoes` · `graficos-catalogo-distribuicao` · `graficos-catalogo-geografia` · `graficos-cores` Cores dos gráficos · `graficos-escolher` Como escolher · `graficos-rosca` Rosca · `graficos-recomendados` Gráficos recomendados · `graficos-inteligencia` Design de inteligência · `graficos-componentes` Componentes e props · `graficos-acessibilidade` Acessibilidade dos gráficos · `card-de-resultado` Card de resultado · `resumo-de-resultado` Resumo de resultado · `barras-destaque-e-funil` Escala em ordem e funil · `barras-com-link` Barras ordenadas com link
- **Exibição de dados** (`data`): `kpi-cards` Cards de KPI · `charts` Gráficos · `table` Tabela · `linhas-colunas` Linhas com tags e ações · `data-tokens` Tokens · `grade-de-miniaturas` Grade de miniaturas
- **Feedback** (`feedback`): `alerts` Alertas · `titulo-e-descricao` Mensagem do alerta · `alerta-com-acao` Alerta com ação · `nota` Nota · `toasts` Avisos temporários · `progress` Progresso · `skeleton` Skeleton · `feedback-tokens` Tokens · `tabs` Abas · `confete` Confete na conquista · `avatar-decorativo` Avatares de enfeite
- **Rótulos** (`badges`): `badges` · `chips-filtraveis` Chips de filtro · `rotulos-timeline` · `avatar` Avatar · `avatar-circles` Avatar Circles · `empty-states` Estados vazios · `badges-tokens` Tokens · `etiquetas` Etiquetas: os tipos · `etiqueta-com-marcador` Etiqueta com marcador · `etiqueta-de-secao` Etiqueta de seção · `pilula-de-destaque-tipo` Pílula de destaque · `etiqueta-de-tema` Etiqueta de tema · `etiqueta-de-estado` Etiqueta de estado · `badge-contador` Contadores (Badge)
- **Ícones** (`icons`): `icon-sizes` Tamanhos e cores · `icon-library` Biblioteca · `icons-tokens` Tokens
- **Overlays** (`overlays`): `pagination` Paginação · `dropdown` Dropdown · `dialogs` Diálogos · `accordion` Accordion · `overlays-tokens` Tokens · `janelas-e-cabecalho` Janela e busca de comandos · `tooltips` Tooltips · `tooltip-curta` 1. Dica curta · `tooltip-longa` 2. Dica longa · `tooltip-informacional` 3. Tooltip informacional · `tooltip-grafico` 4. Tooltip de gráfico · `tooltip-avatar` 5. Tooltip do avatar · `tooltip-menu-da-conta` 6. Tooltip do menu da conta · `bloqueio-e-validacao` Botão cinza e mensagem abaixo · `botao-com-motivo` Motivo do botão desabilitado · `mensagem-abaixo` Mensagem abaixo (validação) · `breadcrumb` Trilha (breadcrumb)
- **Padrões do site** (`site`): `site-rodape` Rodapé · `site-flutuantes` Elementos flutuantes · `site-cookies` Aviso de cookies · `site-entrada` Entrada ao rolar · `site-frentes` Card com luz · `site-curvas` Divisores curvos
- **Molduras e estados** (`molduras`): `molduras-rodape` Rodapé do site · `molduras-conta` Moldura de conta · `molduras-estados` Vazio, final e erro · `molduras-erro` Página de erro (404) · `molduras-alerta-tom` Alerta por tom · `molduras-logo` Componente do logo · `molduras-links` Links de texto e pular para o conteúdo
- **Campos** (`campos`): `campos-campo` Campo e máscaras · `campos-busca` Busca e copiar · `campos-emails` Vários e-mails · `campos-horario` Campo de horário · `campos-chips` Chips de filtro · `campos-escolha` Cartões de escolha · `campos-lista-opcoes` Lista de opções · `campos-botoes` Botões de envio e exclusão · `campos-calendario` Seletor de data (Calendar) · `campos-endereco` Endereço com sugestões (CampoDeEndereco) · `campos-tabela` Tabela adaptável · `campo-com-prefixo` Prefixo, sufixo e desabilitado · `escolha-ordenada` Escolha ordenada · `escala-de-notas` Escala de notas · `item-marcavel` Item marcável · `tabela-linha-atual` Tabela com linha atual · `campos-consentimento` Caixa de consentimento · `campo-com-botao` Campo com botão
- **Peças da área administrativa** (`pecas-admin`): `admin-caixa` Caixa de entrada · `admin-conversa` Conversa · `admin-agenda` Agenda do mês · `admin-etapas` Etapas e cadastro · `admin-quadro` Quadro · `quadro-link-esticado` Quadro com link esticado
- **Seções do site** (`secoes-site`): `secoes-depoimentos` Card de depoimento · `secoes-artigos` Card de artigo · `secoes-logos` Faixa de logos · `secoes-citacao` Citação · `secoes-pilares` Pilares · `secoes-beneficios` Benefícios dos dois lados · `secoes-convite` Card de convite · `secoes-flutuantes` Cartão flutuante e luzes · `secoes-simulacao` Simulação em etapas · `secoes-ecossistema` Diagrama do ecossistema · `secoes-numeros` Números e cards de navegação · `secoes-saiba-prosa` Saiba mais e texto longo · `secoes-carrossel-depoimentos` Carrossel de depoimentos · `secoes-redes-sociais` Links de redes sociais · `secoes-pilulas-destaque` Pílulas de destaque · `secoes-card-rede-social` Card de rede social · `secoes-botao-whatsapp` Botão do WhatsApp
- **Navegação de landing page** (`navegacao-landing`): `nav-exemplo` Página de exemplo · `nav-curva` Curva entre seções · `nav-parallax` Parallax · `nav-menu-ancoras` Menu de âncoras · `nav-progresso` Progresso de leitura · `nav-secao-fixa` Seção fixa · `nav-surgir` Surgir ao rolar e voltar ao topo · `nav-classes` Classes de CSS puro
- **Header global** (`header-global`): `header-global` Header global · `molduras-cabecalho` Cabeçalho do site · `header-logo-celular` Logo no celular · `menu-da-conta` Menu da conta · `cabecalho-sem-itens` Cabeçalho sem itens
- **Menu lateral** (`menu-lateral`): `menu-lateral` Menu lateral · `casca-do-painel` Barra superior e menu lateral
- **Cabeçalho interno** (`cabecalho-interno`): `cabecalho-interno` Cabeçalho interno · `cabecalho-pagina` Cabeçalho da página
- **Hero** (`hero`): `hero` Hero
- **Janelas e folhas** (`sobreposicoes`)
- **Painel lateral** (`sidepanel`): `sidepanel-anatomy` Anatomia · `sidepanel-behavior` Comportamento · `sidepanel-contact` Formulário de contato · `sidepanel-faixas` Faixas do cabeçalho e da ação · `sidepanel-qual-usar` Qual painel usar · `sidepanel-a11y` Checklist de acessibilidade · `sidepanel-usage` Uso · `sidepanel-tokens` Tokens
- **Etapas (Stepper)** (`stepper`): `stepper-demo` Visão geral · `stepper-estados` Estados das etapas · `stepper-modelos` Modelos · `stepper-controles` Voltar e Continuar · `stepper-conteudo` Área de conteúdo · `stepper-a11y` Checklist de acessibilidade · `stepper-usage` Uso
- **Linha do tempo** (`timeline`): `timeline-demo` Demonstração · `timeline-anatomy` Anatomia · `timeline-motion` Movimento: Step Indicator · `timeline-usage` Uso · `lista-de-passos` Lista de passos · `seletor-de-etapa` Seletor de etapa
- **Upload** (`upload`): `upload-dropzone` Área de soltar · `recorte-de-foto` Recorte de foto · `imagem-enviando` Imagem enviando e iniciais
