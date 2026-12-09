# Product Backlog

Status possíveis: **Aprovado, não iniciado** · **Em andamento** · **Implementado (não testado)** · **Implementado e testado** · **Validado com usuários** · **Planejado (não autorizado)** · **Fora de escopo**.

Cada item indica o elo da cadeia de valor em que atua: **Identificar** um desafio → **Investigar** a realidade → **Compreender** as pessoas → **Transformar** o serviço → **Avaliar** os resultados. Itens de fundação são marcados como **Base**.

Referência dos cortes: seção 18 de [`CHALLENGE_METHODOLOGY.md`](CHALLENGE_METHODOLOGY.md). Escopo aprovado: [`../engineering/FIRST_INCREMENT_PROMPT.md`](../engineering/FIRST_INCREMENT_PROMPT.md).

**Atualizado em:** 24/11/2026 (app em stand-by, D-048; ao retomar: atualizar o Next.js por falha de segurança).

---

## Incremento atual (aprovado): Corte 1 + Corte 2

Onde mora e qual banco: decididos (D-005 e D-006). IA desde o começo (D-007). Detalhes e evidências de teste no [Implementation Log](../engineering/IMPLEMENTATION_LOG.md).

Legenda de teste: **banco** = teste executado no banco real (`rls_isolation.sql`); **regras** = testes automatizados (`npm test`); **telas** = fluxo no navegador com o servidor simulado. Nenhum item foi testado ainda com login real e IA real, porque a aplicação não está publicada.

### Corte 1 · Fundação SaaS · Base

| ID | Item | Status | Teste |
|---|---|---|---|
| C1-01 | Cadastro e login de pessoas | Implementado (não publicado) | telas |
| C1-02 | Organizações e membros com papéis iniciais (quem cria vira `org_admin`) | Implementado (não publicado) | banco, telas |
| C1-03 | RLS em todas as tabelas; nenhuma escrita direta nas tabelas | Implementado e testado | banco |
| C1-04 | Auditoria mínima (`audit_events`) em criação, confirmação, edição, respostas e uso da IA | Implementado e testado | banco |
| C1-05 | Testes de isolamento entre duas organizações (e administradora do site sem acesso) | Implementado e testado | banco (8 verificações) |
| C1-06 | README para rodar o projeto | Implementado | revisão |

### Corte 2 · Entrada do desafio · Identificar

| ID | Item | Status | Teste |
|---|---|---|---|
| C2-01 | Tela "O que você quer melhorar?" logo após criar a organização | Implementado (não publicado) | telas |
| C2-02 | `original_statement` gravado literalmente e nunca sobrescrito | Implementado e testado | banco, regras |
| C2-03 | Sugestão da IA editável, separada do texto original | Implementado (não publicado); IA real não testada | telas (IA simulada) |
| C2-04 | Histórico de versões com autor e motivo | Implementado e testado | banco |
| C2-05 | Próxima pergunta, uma por vez, por regra determinística | Implementado e testado | regras, telas |
| C2-06 | "Não sei" com quatro caminhos práticos | Implementado e testado | regras, telas |
| C2-07 | Aviso para não inserir dados identificáveis ou de saúde | Implementado (não publicado) | telas |
| C2-08 | Retomar após atualizar a página | Implementado (não publicado) | telas; após novo login: não testado |
| C2-09 | Validação dos campos do Challenge Model com schema | Implementado e testado | regras |
| C2-10 | Tipos preparados para o Methodology Engine | Implementado | typecheck |

### Acesso master (D-011) · Base

| ID | Item | Status | Teste |
|---|---|---|---|
| M-01 | Funções de leitura da master com registro de cada acesso (auditoria do cliente e registro da plataforma) | Implementado e testado | banco (6 verificações, `master_access.sql`) |
| M-02 | Área master na aplicação: clientes, desafios e desafio completo, somente leitura | Implementado (não publicado) | telas |
| M-03 | Aviso no cadastro de que o estúdio pode acessar os projetos e que tudo fica registrado | Implementado (não publicado) | telas |

### Testes controlados e custo (D-014 a D-016) · Base

| ID | Item | Status | Teste |
|---|---|---|---|
| T-01 | Acesso por convite (lista de teste com e-mail confirmado, ou master), conferido no banco | Implementado e testado | banco (9 verificações, `controlled_access_ai_limits.sql`), telas |
| T-02 | Sugestão da IA guardada por desafio; recarregar não chama a IA de novo | Implementado e testado | banco, telas |
| T-03 | Limites de uso da IA (por desafio, pessoa por dia e plataforma por dia) e chave para desligar | Implementado e testado | banco, regras, telas |
| T-04 | Função da IA com no máximo 2 tentativas por pedido | Publicado (versão 3); chamada real não testada | revisão |
| T-06 | IA desligada até revisar o tratamento de dados da API (D-017) | Aplicado | banco |
| T-07 | Conclusão do uso da IA só pelo servidor | Implementado e testado | banco |
| T-08 | Procedimento de reversão das migrações e versões anteriores da função da IA | Pronto; reversão parcial testada | banco |
| T-05 | Build da aplicação no Netlify só quando a pasta dela muda | Implementado (não publicado) | revisão |
| T-09 | Visual do app pelo Design System Dani Moscatelli: tokens e componentes copiados e atualizados pela rotina diária, que testa o app antes do PR (D-047); DS `697a765`: alertas no padrão novo e cores novas de aviso e erro | Publicado (daniellemoscatelli87/claude#213) | telas |
| T-10 | Atualizar o Next.js do app (falha de segurança conhecida). App em stand-by (D-048): avisar a dona do produto ao retomar | Pendente | — |

### Para fechar o incremento

| ID | Item | Status |
|---|---|---|
| C2-11 | Publicar a aplicação (segundo site no Netlify, subdomínio) | Segundo site publicado em 20/10/2026 (`dm-experience-intelligence.netlify.app`, Private no Netlify); `app.danimoscatelli.com.br` com HTTPS ativo |
| C2-12 | Liberar cadastro e endereço de retorno do login no Supabase | Concluído em 20/10/2026 pela dona do produto: endereço de retorno `https://app.danimoscatelli.com.br/**` adicionado; conferido que o cadastro por e-mail está ligado, "Confirm email" ligado e login anônimo desligado. Site URL não alterado |
| C2-13 | Teste com login real e IA real, no celular | Depois da publicação e da revisão do tratamento de dados do Gemini |
| C2-14 | Teste real de concorrência dos limites da IA (várias chamadas ao mesmo tempo, em conexões diferentes) | **Obrigatório antes de ativar a IA para clientes** (D-018) |

---

## Próximos cortes (planejados, não autorizados)

| Corte | Item | Elo | Status |
|---|---|---|---|
| Comercial | Cobrança antes do uso: cadastro → pagamento → uso (D-013) | Base | Planejado (não autorizado); depende de provedor de pagamento e preços |
| Comercial | Termos de uso e política de privacidade do produto, incluindo o acesso da master (D-011) | Base | Obrigatório antes do lançamento comercial |
| 3 | Motor de condução: perguntas, protocolos em JSON, `next_best_action`, "não sei" completo | Investigar | Planejado (não autorizado) |
| 4 | Registro e síntese: atividades, evidências, cobertura, tela "O que sabemos / O que falta saber" | Investigar · Compreender | Planejado (não autorizado) |
| 5 | Integração de inteligência: busca em protocolos curados, prompts versionados, saída validada e logs | Compreender | Planejado (não autorizado) |
| 6 | Oferta especializada: regras, cartões, consentimento e notificação ao estúdio | Transformar | Planejado (não autorizado) |
| 7 | Teste de ponta a ponta: clínica, hotel e experiência do colaborador, sem regras fixas por setor | Avaliar | Planejado (não autorizado) |

### Condução adaptativa, cadastro e primeiro acesso: proposto, aguardando aprovação

Especificação: `docs/product/ux-onboarding/` (kit v1.0). Proposta e comparação com o código: [`UX_ONBOARDING_PROPOSAL.md`](UX_ONBOARDING_PROPOSAL.md), seção 8 (D-021, D-022). Ordem: UX-3a → UX-3b → UX-1. Nada implementado.

| ID | Item | Elo | Status |
|---|---|---|---|
| UX-3a | Base da condução adaptativa (D-021): contexto mínimo da organização, nome obrigatório, catálogo de protocolos aprovados, Experience Guide com instrumentos, plano inicial pela IA, cartão de atividade, registro estruturado de evidências e regras imediatas de qualidade | Identificar · Investigar | **Aprovado (D-024), em andamento** |
| UX-10 | Cadastro em etapas (D-025): /cadastro/ com dados pessoais, confirmação de e-mail, empresa ou negócio, chamada para o primeiro desafio; "Meus dados" com edição, troca de e-mail e senha | Base | Implementado e testado; aprovado (D-029). CPF e data de nascimento retirados (D-027) |
| UX-13 | Cadastro sem CPF: declaração de maioridade, CNPJ opcional na empresa, aviso de privacidade com aceite registrado (D-027) | Base | Implementado e testado; migrações aplicadas (D-029) |
| UX-14 | Termos de Uso e Política de Privacidade do produto (requisitos em `docs/legal/`) | Base | Requisitos prontos; texto jurídico obrigatório antes do lançamento |
| UX-11 | Contato do site vinculado ao perfil e desafios organizados em projetos (P-009) | Base · Identificar | Pedido detalhado; aguarda proposta e aprovação |
| UX-12 | Botão "Cadastrar" no site do estúdio, apontando para /cadastro/ | Base | Depois (pedido da dona do produto) |
| UX-3b | Adaptação: análise da IA nos marcos, "O que descobrimos até aqui", decisão proposta (aprofundar, outra perspectiva, revisar hipótese, avançar) validada pelo Engine e confirmada pela pessoa | Investigar · Compreender | Proposto (aguardando aprovação) |
| UX-1 | Entrada pública, cadastro completo do cliente fora do acesso público (pagamento pulado nos testes), boas-vindas, "Esqueci minha senha", rodapé "by Dani Moscatelli Studio" (D-022) | Base | Proposto (aguardando aprovação) |
| UX-4 | Revisão dos planos e análises da IA pela dona do produto nos 3 casos fictícios, antes de clientes reais | Investigar | Obrigatório antes de clientes reais |
| UX-5 | Simulação "Visualizar experiência de cliente" para a master | Base | Futuro |
| UX-6 | Convite de pessoas para a organização; encaminhamento a especialista | Base · Transformar | Futuro |
| UX-7 | Anexos de evidências (armazenamento privado, revisão de LGPD) | Investigar | Futuro |
| UX-15 | Curadoria do corpus de protocolos v0.1 (lacunas L1 a L8 de `docs/knowledge/PROTOCOLS_COMPATIBILITY.md`) com fontes do RAG e validação da dona do produto, até `approved` | Investigar · Compreender | Planejado; feito com a dona do produto |
| UX-8 | Expansão da biblioteca metodológica com curadoria (novos protocolos e disciplinas) e RAG especialista | Compreender | Futuro (metodologia, seção 11) |
| UX-9 | Tela na Área master para convidar clientes de teste | Base | Proposto |

### IA independente de fornecedor (D-019): planejado, não autorizado

Diretrizes completas na seção 1 de [`PRODUCT_ARCHITECTURE.md`](PRODUCT_ARCHITECTURE.md). Nenhum item abaixo deve ser antecipado.

| ID | Item | Elo | Status |
|---|---|---|---|
| IA-01 | Proposta técnica da arquitetura com vários fornecedores, aproveitando o código existente | Base | Planejado: apresentar quando começarem o Methodology Engine e o RAG |
| IA-02 | Escolha do modelo conforme a atividade | Base | Planejado (não autorizado) |
| IA-03 | Methodology Engine e RAG sem depender do fornecedor de IA | Investigar · Compreender | Planejado (não autorizado); faz parte dos Cortes 3 a 5 |
| IA-04 | Comparação de modelos: qualidade metodológica, precisão, confiabilidade, privacidade, velocidade e custo | Base | Planejado (não autorizado) |
| IA-05 | Registro de consumo e custo estimado por organização, pessoa e funcionalidade | Base | Planejado (não autorizado); hoje `ai_usage` registra uso por desafio, organização e pessoa, sem custo |
| IA-06 | Limites de uso de IA por plano de assinatura | Base | Planejado (não autorizado); depende do corte comercial |
| IA-07 | Serviço de IA com condições adequadas de privacidade e proteção de dados, antes de dados reais de clientes | Base | Obrigatório antes de usar dados reais; depende de decisão e contratação pela dona do produto |

Horizontes seguintes (H1 a H3) estão na seção 7 da visão e não foram detalhados em itens de backlog.

---

## Fora de escopo do primeiro incremento

Conforme a seção 14 de `CHALLENGE_METHODOLOGY.md` e o `CLAUDE.md`:

- Cobrança e assinaturas.
- RAG real ou simulado (nada de "RAG" feito com textos soltos ou prompts).
- Diagnóstico avançado e ciclo de transformação completo.
- Desenhos visuais complexos (mapas, canvases).
- Integração com sistemas clínicos ou coleta de dados pessoais de pacientes.
- Agente autônomo que executa ações externas.
- Métricas preditivas.

---

## Site do estúdio: fila de pedidos (não iniciados)

Pedidos da dona do produto para o site do estúdio (área restrita), fora do produto DM | Experience Intelligence.

| ID | Item | Situação |
|---|---|---|
| SITE-01 | **Agendar o envio da autorização da galeria** (Parceiros > Autorização da galeria): escolher os destinatários (alguns ou todos), definir data e hora, visualizar o e-mail antes, programar o envio e depois alterar ou excluir o agendamento. Pedido em 16/11/2026. | Publicado em 16/11/2026 |
| SITE-03 | **E-mails de contato@ no painel**: e-mails enviados direto para contato@danimoscatelli.com.br aparecem na página Contatos com o selo "E-mail" (formulário com "Site"), só os novos, com aviso no Gmail da dona. Pedido em 23/11/2026. | Implementado, aguardando o segredo da caixa e a publicação |
| SITE-02 | **Pesquisa pública Moda em Curitiba + Projetos > Pesquisas** (área restrita): página pública da pesquisa (apresentação, 10 perguntas do questionário revisado, pergunta aberta opcional, convite para novidades com consentimento, telas de encerramento e agradecimento) e painel com gráficos, destaques, relatos, interessados, link para copiar e botão para tirar do ar; notificação no sino a cada nova resposta. Pedido em 23/11/2026. Pergunta 2.1 (motivos para comprar em marketplaces ou lojas online de outras cidades) pedida em 23/11/2026. | Publicado em 23/11/2026; pergunta 2.1 implementada, aguardando publicação |
| SITE-05 | **Site público em React com o Design System** (D-053): uma página por lote, mesmos endereços, textos e cabeça (plano em `docs/engineering/SITE_REACT.md`). Decisão de 27/11/2026. | S0 (limpeza) feito; S7: 404, descadastro e privacidade publicados em 27/11/2026; S1 (casca do site) e S2 (Projeto Piloto) publicados em 27/11/2026; S3 (página inicial) e S4 (Rede de Parceiros) publicados em 27/11/2026; S5: cadastro de parceiro publicado em 28/11/2026 (confete, "https://" e janela da política de volta com o DS `27ff621`), autorizar galeria publicada em 28/11/2026 com o `RecorteDeFoto` (S5b), e o build de HTML da raiz saiu; roda do ecossistema e campos da simulação de volta na Rede de Parceiros (DS `27ff621`); S6 (pesquisa) publicado em 28/11/2026 com `EscolhaOrdenada` e `EscalaDeNotas` (DS `27ff621`); S8 aguarda a escolha da versão do EI. **Corrigido pela D-064 (28/11/2026):** as páginas originais voltam com a estrutura de antes e só as cores e os cards do DS; todas as páginas originais voltaram (pesquisa, início, Projeto Piloto, Rede de Parceiros com o cadastro e autorizar galeria; React só em prévia); descadastro centralizado; 404 em card e links sem código válido mostrando a 404 (DS `4bbaaca`) |
| SITE-04 | **Área restrita em React com o Design System** (D-051): uma página por lote, do mais simples ao mais complexo (plano em `docs/engineering/ADMIN_REACT.md`). Pedido em 27/11/2026. | Casca e Início publicadas em 27/11/2026 (D-052); Lançamento, Configurações e Comunicados publicadas em 27/11/2026 (D-054); Reuniões e Contato publicadas e páginas de HTML apagadas em 27/11/2026 (D-055); Parceiros e Pesquisas publicadas e as últimas páginas de HTML, `admin.css` e `admin.js` apagadas em 28/11/2026 (D-056); com o DS `0685afb`, o Contato recuperou as sugestões de endereço da reunião e os anexos por arrastar; Pesquisas com as etiquetas "Online" (bolinha verde piscando) e "Offline" (bolinha cinza apagada, 29/11/2026), o ícone clicável e o hover nos cantos do card corrigido em 28/11/2026 (branch `claude/pesquisas-card`, aguardando o DS e a publicação) |
| SITE-06 | **Peças do DS nas páginas originais** (D-065): links das redes sociais, pílulas de destaque, depoimentos, card das recomendações do LinkedIn e botão do WhatsApp vindos do DS (classes `.ds-…`, CSS do DS), sem mudar a estrutura; site e área restrita na versão `7942645` do DS. Pedido em 28/11/2026. | Implementado e testado em 29/11/2026 (branch `claude/site-pecas-ds`), aguardando publicação. Fora: apresentações do EI (ainda com `whatsapp.js`) e os botões de compartilhar da pesquisa. |
| SITE-07 | **Tipos de etiqueta do DS no site e na área restrita** (D-066): etiqueta do topo (com marcador), de seção, de tema e de estado (ChipDeEstado com ícone) nas páginas originais, na prévia em React e na área restrita; site e área restrita na versão `f8779e5` do DS; "Notificar lançamento" da página inicial com o `CampoComBotao` do DS. Pedido em 29/11/2026. | Implementado e testado em 29/11/2026 (branch `claude/site-admin-ds`, que também junta `claude/site-pecas-ds` e `claude/pesquisas-card`), aguardando a aprovação da dona do produto para publicar. Pendentes para ela decidir: "Etapa 01/02/03", o selo do card "E depois do projeto-piloto?", "Para sua empresa"/"Para o Studio" e os ícones escolhidos para estados fora da tabela do DS |
| SITE-08 | **Resultado das pesquisas no Card de resultado do DS** (D-067): cada pergunta da aba Resultado com o "Modelo A" escolhido pela dona do produto: rótulo, pergunta, quantos responderam, o resumo em destaque (`ResumoDeResultado`), o gráfico, as notas e "Ver números"; DS `1cb34cc`. Pedido em 30/11/2026. | Implementado e testado em 30/11/2026 (branch `claude/inteligencia-card-resultado`), aguardando a aprovação da dona do produto para publicar |
| SITE-09 | **Últimas peças do DS no site e na área restrita** (D-068): DS `24ce727`; tooltips do DS no lugar do `title` e nos botões só de ícone, `BotaoComMotivo`, confirmação com o botão ativo e a mensagem embaixo, menu da conta do DS, ícone com base em três estados, benefícios dos dois lados no Projeto Piloto, ação nos cards (Galeria com o botão Ações; "Ler artigo" à direita). Pedido em 30/11/2026. Fora: aba "Saiba mais" e curva (não ficam iguais), mensagens de erro das páginas originais (falta a peça em CSS puro no DS), dica do "Mostrar senha" e do gráfico no celular (dentro do DS). | Implementado e testado em 30/11/2026 (branch `claude/ds-tudo-dm`), aguardando a aprovação da dona do produto para publicar |
| SITE-10 | **Aviso "Tem um projeto?" à esquerda do botão do WhatsApp** (D-069): no computador (a partir de 640 px), o aviso da página inicial no modelo dos balões do DS (`AvisoDoWhatsApp`), sem cobrir os links das redes sociais; no celular, como está hoje (revisão da dona do produto); junto, a base rosada dos ícones dos Pilares. Decisão de 30/11/2026. | Publicado em 30/11/2026 (PR #285). Na primeira visita, o aviso espera a resposta sobre cookies (D-070). |
| SITE-11 | **Card com luz no Projeto Piloto** (D-071): os cards do "Escopo de atuação" com o card com luz do DS (opção A da dona do produto): luz suave na cor da marca que segue o mouse e contorno que acende de leve, no claro e no escuro, nos dois DS. | Feito e testado localmente (30/11/2026), branch `claude/card-com-luz`; aguarda o "sim" para publicar (DS e site). |
| SITE-14 | **Gaveta de contato sem a linha acima do botão** (D-074): a barra de ação espelha o degradê do cabeçalho e o formulário rola por baixo dele, com as faixas do painel lateral do DS (`.ds-painel-lateral__…`); mesmo ajuste no `SidePanel` e no exemplo "Drawer Panel" dos dois DS. Revisão do mesmo dia: a nota "Ambiente seguro." fica centralizada, sem linha acima e sem "Dani Moscatelli Studio" (padrão do `SidePanelFooter` nos dois DS). Pedido em 30/11/2026. | Feito e testado localmente (branch `claude/modal-contato` no site e nos dois DS); aguarda o "sim" da dona do produto. Pendente: decidir a proposta SidePanel × Sheet; levantamento da gaveta contra o DS (campos sem rótulo visível e outros pontos) entregue à parte, sem mudanças. |
| SITE-15 | **Card de depoimento: borda animada, aspas em cinza, mesma altura e cargo em até duas linhas** (D-075): na página original e na prévia em React, com o DS `claude/depoimento`. Pedido em 30/11/2026, cargo corrigido em 01/12/2026. | Feito e testado localmente (branch `claude/depoimento`); aguarda o "sim" da dona do produto para o DS e o site. |
| SITE-27 | **Abas sublinhadas no fundo da página e cabeçalho da página com a trilha** (D-087): pílula só dentro de cards (Análise da rede em sanfona no celular); o cabeçalho da página do DS com a trilha sempre visível ("Área restrita › tela"), no máximo 3 níveis, 60 px até os botões e, sem espaço, a trilha que encolhe antes do desenho do celular. Pedidos em 30/11 e 01/12/2026. | Publicado em 01/12/2026 com o sim da dona do produto (os dois cards juntos). |
| SITE-28 | **Trilha só quando há caminho** (D-088): telas do menu da área restrita sem trilha, com os botões ao lado do título; nas telas abertas a partir de outra, a trilha mostra só as telas de cima. Pedido em 06/12/2026. | Publicado com o "sim" da dona do produto (06/12/2026). |
| SITE-29 | **Pré-título, título e descrição em todo cabeçalho** (D-089): pré-título pelo grupo do menu, descrições em Contato, Reuniões e Lançamento e nome curto da pesquisa ("Moda em Curitiba"). Pedido em 06/12/2026. | Publicado com o "sim" da dona do produto (06/12/2026); coluna nova aplicada no Supabase. |
| SITE-30 | **Hero das landing pages com o hero do DS** (D-090): página inicial, Projeto Piloto e Rede de Parceiros com o hero com a aba Saiba mais do DS (dois estados no celular, como no DS); no celular, nenhum texto da seção seguinte na primeira tela; no computador, foto e redes sociais sempre juntas (64 px). Prints comentados de 02/12/2026. | Feito e testado localmente (branch `claude/sincronizar-ds-completo`, com o DS `componente/ligar-hero-com-aba`); aguarda o "sim" da dona do produto para o DS e o site, com os vídeos. |
| SITE-26 | **Alertas na cor do tom, título em negrito e botão do alerta cheio no tom; mensagem em título + descrição** (D-086): toda mensagem de alerta com o título (o que aconteceu, em negrito) e a descrição (o que fazer, em peso regular), na gaveta de contato, no Projeto Piloto, na pesquisa, na área restrita, na galeria e no cadastro da Rede de Parceiros; os alertas do site em React e da área restrita com o texto na cor do tom, só o título em negrito; a descrição e a frase única em peso regular; o botão do alerta com ação cheio, no fundo da base do ícone; a base do ícone misturada em sRGB. Nas páginas originais, a gaveta de contato com o alerta no mesmo desenho, os erros gerais do Projeto Piloto e da pesquisa na cor do erro, em peso regular e o aviso de rascunho do cadastro de parceiros em --info-text. Pedido de 01/12/2026, revisado no mesmo dia com a imagem anotada da dona do produto. Inclui o primeiro passo, "erro no formulário em vermelho": o alerta de erro do DS com a mensagem em `--error-text` e o X no círculo, na gaveta de contato (prévia em React), no cadastro do Projeto Piloto, na pesquisa, na autorização da galeria, no descadastro e na área restrita; nas páginas originais, os erros do Projeto Piloto em `--error-text`. Pedido de 01/12/2026. | Feito e testado localmente (branch `claude/alerta-cor-do-tom`, que inclui o SITE-25); aguarda o "sim" da dona do produto. Pendente de decisão: o texto de informação no tema escuro do DS Dani Moscatelli (4,4:1). |
| SITE-25 | **Carrossel de depoimentos do DS na página inicial** (D-085): na página original e na prévia em React, o `CarrosselDeDepoimentos` do DS (HTML puro `.ds-carrossel-depoimentos` na original): navegação igual à do DS (duas setas de contorno, desabilitadas nas pontas; saem a seta vermelha, os pontos e o contador) e o respiro da sombra do hover dentro do componente. Revisão de 01/12/2026. | Feito e testado localmente (branch `claude/carrossel-depoimentos`); aguarda o "sim" da dona do produto, junto do DS `claude/depoimento-vidro`. |
| SITE-23 | **Borda de 2 px só nos campos** (D-083): pelas capturas da dona do produto: voltam ao contorno de antes a cápsula do "Notificar lançamento", a escolha ordenada e as caixas de opções da gaveta de contato (que está sendo trocada pelas listas abertas); as caixas de nota da pesquisa, a escala de notas e a busca do painel continuam com a borda de 2 px, como no ar. Correção e revisão de 01/12/2026. | Publicado em 01/12/2026, aprovado pela dona do produto no quadro de ajustes. |
| SITE-19 | **Aviso "Tem um projeto?" em todas as páginas com o botão do WhatsApp** (D-079): Projeto Piloto, Seja Parceiro, privacidade, 404 e a prévia em React, além da página inicial; depois da resposta aos cookies, sem voltar se fechado; some enquanto a página rola e enquanto outro botão flutuante está ao lado do WhatsApp. Relato e revisão de 01/12/2026. | Publicado em 01/12/2026, aprovado pela dona do produto no quadro de ajustes. |
| SITE-17 | **Borda dos campos #E9E9EC com 2 px** (D-077): todos os campos do site (gaveta de contato, Projeto Piloto, cadastro da Rede de Parceiros, autorização da galeria, pesquisa e a área restrita em React) com a borda nova do DS, sobre o campo branco. Decisão de 01/12/2026. | Publicado em 01/12/2026 (PR #292). |
| SITE-20 | **Card de depoimento com a animação do card com luz** (D-080): na página inicial original e na prévia em React, a luz que segue o cursor e a subida do card do "Escopo de atuação", no tema claro, sem contorno aceso e com espaço para a sombra antes dos controles do carrossel. Pedido e revisão de 01/12/2026. | Publicado em 01/12/2026 (PR #293). |
| SITE-18 | **Gaveta de contato do site com as peças do DS (a da prévia)** (D-078): "Qual é o seu tipo de negócio?" com rádio à esquerda, título e descrição, sem borda (`OpcaoDeRadio`, nova nos dois DS); dias em caixas de marcar em cinco colunas; revisão de 01/12/2026: "Outro" sem dois pontos e com o campo só quando escolhido; dias com a descrição "Selecione uma ou mais opções conforme sua disponibilidade." abaixo do rótulo. Pedido em 30/11/2026; opção B (trocar a gaveta das páginas originais pela da prévia) aprovada em 01/12/2026. | Publicado em 01/12/2026, aprovado pela dona do produto no quadro de ajustes. Fora do escopo: os campos do DS em CSS puro (hoje o desenho fica em `menu.css`). |
| SITE-21 | **Menu da conta e balões no modelo novo do DS** (D-081): menu do avatar da área restrita com seta, cabeçalho cinza claro e links sem divisórias; "Mais ações", ícone sobre vidro e o cartão informacional do mapa nos apps do site. Pedido em 01/12/2026 ("Problema na atualização dos tooltips"). | Publicado em 09/12/2026 com o "sim" da dona do produto, junto dos dois DS e da FindLook. |
| SITE-12 | **Passos "Como funciona a parceria" com a ListaDePilares do DS** (D-072): círculo só com contorno que acende por fora, com o mesmo halo do nó, quando a luz passa (revisão de 30/11/2026), na página original do Projeto Piloto (classes `.ds-pilares`) e na prévia em React. Pedido em 30/11/2026. | Feito e testado localmente (branch `claude/pilares-site`); aguarda o "sim" da dona do produto. A página original da Rede de Parceiros (`rx-pilares`) fica para outro corte. |
| SITE-13 | **Card do Programa Projeto Piloto no mesmo tipo do "Seja Parceiro"** (D-073): novo `CardDeConvite` do DS (círculo com anel rosa, etiqueta, título, texto, divisor e rodapé com a ação), usado nas páginas originais e na prévia da Rede de Parceiros (sem mudar o desenho, com a foto e a assinatura) e do Projeto Piloto (revisão de 01/12/2026: conteúdo de antes, ícone do prédio no lugar da foto, sem assinatura). Pedido em 30/11/2026. | Feito e testado localmente (branch `claude/card-convite-pp` no site e no DS); aguarda o "sim" da dona do produto. |
| SITE-24 | **Timeline com círculos sem transparência** (D-084): cópia do componente do DS em `apps/site` e `apps/area-restrita`. Correção de 01/12/2026. | Feito e testado localmente (branch `claude/timeline-opaca`); aguarda o "sim" da dona do produto. |
