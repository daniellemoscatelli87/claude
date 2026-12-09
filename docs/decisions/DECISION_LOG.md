# Decision Log

Cada decisão registra: data, quem decidiu, o que foi decidido, fundamento, alternativas consideradas e impacto. Decisões pendentes ficam na seção final até a dona do produto decidir.

Legenda de origem: **Dona do produto** (decidido por Dani Moscatelli) · **Proposta do Claude, aprovada** · **Proposta do Claude, pendente**.

---

## D-001 · 19/10/2026 · Documentação como parte integrante do produto

- **Origem:** Dona do produto.
- **Decisão:** a documentação do DM | Experience Intelligence é tratada como parte do produto, versionada no repositório, e não como material de apoio descartável.
- **Fundamento:** permitir continuar o desenvolvimento em novas sessões sem reconstruir o contexto e manter rastreável o que foi decidido, construído e validado.
- **Alternativas consideradas:** manter os documentos apenas no chat ou em arquivos soltos fora do repositório (descartado: o contexto se perde entre sessões).
- **Impacto:** toda entrega do produto inclui a atualização dos registros correspondentes no mesmo commit.

## D-002 · 19/10/2026 · Quatro registros permanentes

- **Origem:** Dona do produto.
- **Decisão:** manter quatro registros permanentes, atualizados pelo Claude sempre que uma funcionalidade for criada:
  - **Product Vision** (`docs/strategy/PRODUCT_VISION.md`): onde queremos chegar.
  - **Product Backlog** (`docs/product/PRODUCT_BACKLOG.md`): o que construir e em qual prioridade.
  - **Decision Log** (este arquivo): decisões, porquês e alternativas.
  - **Implementation Log** (`docs/engineering/IMPLEMENTATION_LOG.md`): o que foi desenvolvido, testado e colocado em funcionamento.
- **Fundamento:** separar visão, prioridade, decisão e execução real, para não confundir roadmap com algo pronto.
- **Alternativas consideradas:** um único documento de status (descartado: mistura intenção com fato).
- **Impacto:** índice e regras de atualização em `docs/README.md`; referência no topo do `CLAUDE.md`.

## D-003 · 19/10/2026 · O produto não pode virar um gerenciador de jornadas com IA

- **Origem:** Dona do produto.
- **Decisão:** a plataforma transforma competências especializadas de Service Design, pesquisa, experiência, negócios e operações em capacidade acessível às organizações. O valor está em a organização conseguir **Identificar um desafio → Investigar a realidade → Compreender as pessoas → Transformar o serviço → Avaliar os resultados**, mesmo sem especialistas internos. Produzir mapas, diagnósticos ou relatórios não é o valor em si.
- **Fundamento:** riscos estratégicos da seção 12 da visão (virar chatbot genérico, ferramenta para designers, dashboard ou aplicativo de jornada digital).
- **Alternativas consideradas:** nenhuma; é um princípio de produto.
- **Impacto:** registrado na seção 16 de `PRODUCT_VISION.md`. Todo item do backlog indica em qual elo da cadeia atua.

## D-004 · 19/10/2026 · Organização dos documentos no repositório

- **Origem:** instrução do kit (`CLAUDE.md` e `FIRST_INCREMENT_PROMPT.md`), executada pelo Claude.
- **Decisão:** documentos do kit copiados sem alteração de conteúdo:
  - `03-visao-negocio-produto-roadmap-v1.md` → `docs/strategy/PRODUCT_VISION.md` (acrescida apenas a seção 16, com a declaração da dona do produto);
  - `01-architecture-challenge-methodology-v1.md` → `docs/product/CHALLENGE_METHODOLOGY.md`;
  - `02-prompt-claude-code-primeiro-incremento.md` → `docs/engineering/FIRST_INCREMENT_PROMPT.md`;
  - `CLAUDE.md` → raiz do repositório (acrescida apenas uma nota de escopo no topo, porque o repositório também contém o site do estúdio).
- **Também criados:** `docs/README.md` (índice), `docs/strategy/BUSINESS_MODEL_CANVAS.md` e `docs/strategy/ROADMAP.md` (apontam para as seções 4 e 7 da visão, para não haver duas versões), `docs/research/VALIDATION_LOG.md` (vazio).
- **Fundamento:** seção 13 da visão e passo 1 do prompt do primeiro incremento.
- **Impacto:** nenhum código do site foi alterado. A pasta `docs/` não é publicada no site (o build só publica `public/` e a página inicial).

## D-005 · 19/10/2026 · O produto é uma aplicação própria dentro deste repositório

- **Origem:** Dona do produto (escolheu a alternativa A da antiga pendência P-001).
- **Decisão:** o DM | Experience Intelligence será uma aplicação própria em Next.js + TypeScript, em pasta separada deste repositório, publicada como um segundo site no Netlify, em subdomínio próprio.
- **Fundamento:** separar o SaaS do site do estúdio, seguir a arquitetura recomendada no kit e permitir vender o produto de forma independente.
- **Alternativas consideradas:** rota dentro do site atual (mistura o SaaS com o site e dificulta testes); repositório separado (fora do repositório que a dona do produto acompanha).
- **Pendente dentro desta decisão:** nome do subdomínio (será perguntado quando a publicação for configurada).

## D-006 · 19/10/2026 · O produto usa o mesmo projeto Supabase do site

- **Origem:** Dona do produto. Fundamento dado por ela: "os clientes são clientes do estúdio".
- **Decisão:** o produto usa o projeto Supabase do site (`lipfvnerohkaajegqvwr`), com tabelas e regras de acesso próprias do produto.
- **Alternativas consideradas:** projeto Supabase exclusivo do produto (recomendado pelo Claude por separar fisicamente os dados dos clientes do SaaS dos dados do site); estúdio com acesso a todos os dados dos clientes (não escolhido).
- **Regra que continua valendo:** o acesso do estúdio não é global. O papel `admin` do site **não** dá acesso aos desafios, evidências e demais dados das organizações clientes; o estúdio só acessa dados de uma organização quando ela autorizar explicitamente (papel `studio_consultant` por convite, previsto na metodologia).
- **Riscos registrados:**
  - um erro de política de acesso pode expor dados de clientes junto com dados do site; mitigação: RLS em todas as tabelas do produto e testes automatizados de isolamento;
  - o produto exige cadastro aberto de pessoas no Supabase Auth, que hoje é compartilhado com a área restrita do site; mitigação: antes de liberar o cadastro, revisar todas as políticas do site para confirmar que nenhuma dá acesso a quem apenas tem conta.

## D-007 · 19/10/2026 · IA desde o primeiro incremento

- **Origem:** Dona do produto ("Quero com IA desde o começo").
- **Decisão:** a organização inicial do desafio é sugerida pela IA (Google Gemini, já usado pelo site, com a chave nos segredos do Supabase). A sugestão é sempre editável e nunca substitui o texto original.
- **Alternativa considerada:** começar sem IA, com campos guiados (recomendada pelo Claude por deixar a escolha do provedor para depois).
- **Guardrails aplicados:** a IA não aponta causa, não propõe solução, não presume solução digital, não reproduz dados que identifiquem pessoas e só usa o que o texto diz. Prompt versionado (`interpretacao_desafio_v1`); a resposta é validada por schema antes de aparecer; a auditoria registra modelo e versão do prompt. A IA não escolhe a próxima pergunta nem autoriza avanço de fase (regra determinística).
- **Ainda pendente (visão, seção 14):** custos, limites e política de retenção do provedor de IA; avaliação de qualidade das sugestões com usuários.

## D-008 · 19/10/2026 · Site estático e escrita somente por funções do banco

- **Origem:** Proposta do Claude, aplicada no Corte 1.
- **Decisão:** a aplicação Next.js é gerada como site estático (sem servidor próprio). Leituras usam as regras de acesso do banco (RLS); toda escrita passa por funções do banco (`ei_create_organization`, `ei_create_challenge`, `ei_confirm_structure`, `ei_answer_question`) que conferem o papel da pessoa e gravam versão e auditoria na mesma transação. As APIs não escrevem direto nas tabelas.
- **Fundamento:** nenhum segredo fica no navegador nem num servidor a mais; a segurança fica concentrada e testável no banco; publicação simples no Netlify.
- **Alternativas consideradas:** rotas de API no servidor Next.js (exigiria guardar segredos e manter um servidor); escrita direta nas tabelas com RLS (versão e auditoria poderiam ser puladas).
- **Impacto:** os contratos lógicos da metodologia (seção 16, `POST /api/challenges` etc.) são atendidos por essas funções e pela função de IA, não por rotas `/api`.

## D-009 · 19/10/2026 · Tabela investigation_questions antecipada

- **Origem:** Proposta do Claude, aplicada no Corte 2.
- **Decisão:** além das cinco tabelas pedidas, foi criada `investigation_questions` (prevista na seção 15 da metodologia) para guardar as respostas das perguntas de entendimento, inclusive "não sei" e o caminho escolhido.
- **Fundamento:** o prompt pede para justificar tabelas extras. Sem ela, as respostas não persistiriam após recarregar a página (C2-06, C2-08, AC-12).

## D-010 · 19/10/2026 · Migrações do produto versionadas no repositório

- **Origem:** Proposta do Claude (antiga pendência P-003), aplicada.
- **Decisão:** toda mudança de banco do produto nasce como arquivo em `apps/experience-intelligence/supabase/migrations/` e é aplicada a partir dele.

## D-011 · 19/10/2026 · A usuária master vê todos os projetos dos clientes, com registro

- **Origem:** Dona do produto ("Dani Moscatelli poderá em algum momento visualizar sim os projetos dos clientes, pois ela é a usuária master"; escolheu "Vê tudo, com registro").
- **Decisão:** a usuária master vê todas as organizações, todos os desafios e as respostas. Todo acesso passa por funções do banco que registram quem viu o quê e quando, na auditoria da organização do cliente (visível para a administração do cliente) e no registro da plataforma (`master_access_log`). A master não tem leitura direta nas tabelas, então não existe acesso sem registro.
- **Altera:** a regra "o acesso de estúdio não é global" (`CLAUDE.md`, metodologia seção 15 e D-006) e "administrador SaaS sem acesso irrestrito aos dados de clientes" (visão, seção 2.2). Os textos originais do kit não foram editados; esta decisão prevalece sobre eles.
- **Quem é master:** marca `ei_master` no `app_metadata` da conta (definida só no servidor), separada do papel `admin` do site. Aplicada à conta contato@danimoscatelli.com.br.
- **Alternativas consideradas:** ver só com autorização do cliente (regra anterior); ver tudo sem registro (descartada: não há como provar ao cliente quem acessou).
- **Obrigatório antes do lançamento comercial:** termos de uso e política de privacidade do produto informando esse acesso (LGPD). Por enquanto, a tela de cadastro avisa que a equipe do estúdio pode acessar os projetos e que cada acesso fica registrado.

## D-012 · 19/10/2026 · Login do cliente separado do admin

- **Origem:** Dona do produto.
- **Decisão:** o cliente tem a própria conta e entra pela plataforma; a área restrita do site continua só da administradora. As contas ficam no mesmo Supabase Auth (D-006), mas uma conta de cliente não dá acesso a nada do site (testado: o papel `admin` vem só do `app_metadata`).

## D-013 · 19/10/2026 · Fluxo comercial: cadastro, pagamento e uso; livre durante os testes

- **Origem:** Dona do produto ("A pessoa vai vir de um fluxo de cadastro > pagamento e daí vai poder usar a plataforma"; para agora escolheu "Livre para testes").
- **Decisão:** no produto comercial, a pessoa só usa a plataforma depois do pagamento. Enquanto a cobrança não existir, qualquer pessoa cadastrada usa sem pagar, e a tela de cadastro informa que a plataforma está em fase de testes.
- **Pendente (bloqueia o corte de cobrança, não os testes):** provedor de pagamento, preços e planos (visão, seção 14).

## D-014 · 20/10/2026 · Testes reais controlados: acesso por convite

- **Origem:** Dona do produto ("preparar a aplicação para testes reais controlados após a publicação, restringindo inicialmente o acesso").
- **Decisão:** durante a fase de testes, só usam a plataforma a master e as pessoas cujo e-mail está na lista `ei_testers` e foi confirmado na conta. Sem isso, a pessoa entra, mas vê "Acesso por convite" e não cria organização, desafio nem usa a IA. Conferido no banco (`ei_has_access`), não só na tela.
- **Fundamento:** o Supabase Auth é compartilhado com o site (D-006); qualquer pessoa pode criar conta, então o controle precisa estar no banco.
- **Alternativas consideradas:** deixar o cadastro do Supabase fechado e convidar pelo painel (também gratuito, mas fecha o cadastro do site inteiro e não impede uso por quem já tem conta); senha única de acesso (fácil de vazar).
- **Como convidar:** um comando no SQL Editor (README da aplicação).

## D-015 · 20/10/2026 · IA com custo controlado

- **Origem:** Dona do produto ("implemente mecanismos para evitar consumo desnecessário das APIs de inteligência artificial").
- **Decisão:**
  - a sugestão da IA fica guardada por desafio (`ai_interpretations`); abrir ou recarregar a página devolve a guardada, sem nova chamada;
  - cada uso é reservado no banco antes da chamada (`ei_ai_begin`) e contado em `ai_usage`, inclusive os que falham;
  - limites iniciais: 3 por desafio, 20 por pessoa por dia, 100 na plataforma por dia; ajustáveis em `ei_settings` sem publicar código;
  - chave `ai_enabled` desliga a IA na hora; a pessoa continua preenchendo à mão;
  - duas chamadas simultâneas para o mesmo desafio são bloqueadas;
  - no máximo 2 tentativas por pedido (antes eram até 10) e limite de tamanho da resposta;
  - "Tentar de novo" só aparece quando pode funcionar.
- **Altera:** D-007 dizia que a auditoria não guarda o texto gerado. A auditoria continua sem o texto; a sugestão passa a ser guardada em tabela própria, sem acesso direto pelas APIs, para não pagar duas vezes pela mesma sugestão.
- **Números dos limites:** escolhidos pelo Claude como ponto de partida conservador; a dona do produto pode mudar a qualquer momento.

## D-016 · 20/10/2026 · Custo operacional mínimo

- **Origem:** Dona do produto (desativou o ambiente de homologação por custo; "nunca contrate, ative ou provisione serviços pagos sem minha autorização").
- **Decisão:** sem ambientes adicionais pagos. Testes automatizados, testes no banco dentro de transação desfeita e telas com servidor simulado; testes reais só depois da publicação, com acesso por convite (D-014). Nenhum serviço, plano ou recurso pago é ativado sem autorização.
- **Riscos de custo conhecidos:** listados no Implementation Log (entrada de 20/10/2026).

## D-017 · 20/10/2026 · IA desligada até revisar o tratamento de dados; conclusão do uso só pelo servidor

- **Origem:** Dona do produto (condições para aplicar a migração e publicar a função da IA).
- **Decisão:**
  - a IA fica desligada (`ei_settings.ai_enabled = false`) até a revisão das condições de tratamento de dados da API do Gemini; nenhuma informação real de cliente vai para a IA antes disso;
  - `ei_ai_finish` só pode ser chamada pelo servidor (função da IA com a chave de serviço); pessoas logadas não gravam sugestão nem auditoria de IA direto pela API;
  - toda mudança de banco do produto tem procedimento de reversão em `apps/experience-intelligence/supabase/rollback/`, e as versões anteriores da função da IA ficam guardadas na mesma pasta.
- **Religar a IA:** só com autorização da dona do produto, com um comando no SQL Editor (README da aplicação).

## D-018 · 20/10/2026 · Gemini sem faturamento; condições para religar a IA

- **Origem:** Dona do produto.
- **Fato verificado por ela:** a chave do Gemini está no Free Tier, no projeto "Rede de parceiros" do Google AI Studio, sem faturamento configurado.
- **Decisão:** não ativar faturamento neste momento. A IA continua desligada e o acesso continua restrito por convite.
- **Antes de ativar a IA para clientes, obrigatório:**
  - revisar as condições de tratamento de dados da API do Gemini no nível usado (D-017);
  - fazer um teste real de concorrência dos limites (C2-14). Os testes até agora rodaram em uma conexão só; a garantia contra chamadas simultâneas vem da trava do banco e ainda não foi medida com conexões paralelas.
- **Proibido sem nova autorização:** executar `supabase/rollback/20261020120000_reverter.sql`, que apaga as tabelas de convite e uso da IA.

## D-019 · 20/10/2026 · Arquitetura de IA independente de fornecedor

- **Origem:** Dona do produto.
- **Decisão:** a plataforma não fica dependente só do Gemini. A arquitetura deve permitir usar modelos do Google Gemini, da Anthropic (Claude), da OpenAI e de outros fornecedores. As seis diretrizes estão na seção 1 de [`PRODUCT_ARCHITECTURE.md`](../product/PRODUCT_ARCHITECTURE.md):
  1. escolher o modelo conforme a atividade;
  2. Methodology Engine e RAG independentes do fornecedor;
  3. comparar modelos por qualidade metodológica, precisão, confiabilidade, privacidade, velocidade e custo;
  4. registrar consumo e custo estimado por organização, pessoa e funcionalidade;
  5. limites de uso de IA por plano de assinatura;
  6. contratar ou configurar serviços com condições adequadas de privacidade antes de processar dados reais de clientes.
- **Fundamento:** evitar dependência de um único fornecedor e poder escolher pela qualidade, pela privacidade e pelo custo de cada atividade.
- **O que não muda agora:** nenhuma API nova é contratada ou integrada; a IA continua desligada (D-017, D-018); os controles de custo (D-015) continuam valendo.
- **Próximo passo:** quando começarem o Methodology Engine e o RAG, o Claude apresenta uma proposta técnica que aproveite o código existente. Nada é implementado antes da aprovação.

## D-020 · 20/10/2026 · A IA desenha o discovery desde a submissão do desafio

- **Origem:** Dona do produto ("A IA precisa começar a atuar desde o momento que a empresa submeteu o desafio, pois todas as etapas posteriores vão se desenhar de acordo com o desafio… Um discovery mal feito vai gerar recomendações ruins").
- **Decisão:** ao submeter o desafio, a IA propõe o plano de discovery: o que perguntar, qual método aplicar e o que a pessoa precisa fazer para obter e enviar as informações. As regras e os protocolos versionados (metodologia, seções 7 e 8) validam o plano e servem de contingência.
- **Fundamento:** a qualidade do discovery determina a qualidade das recomendações. Perguntas fixas não servem a desafios diferentes.
- **Guarda-corpos mantidos:**
  - a IA escolhe métodos só do catálogo e justifica;
  - o plano é validado e salvo, e recarregar não gera nada;
  - limites de uso;
  - a pessoa confirma o entendimento;
  - sem RAG simulado;
  - só dados fictícios no plano gratuito do Gemini (D-017, D-018).
- **Implementação:** proposta no corte UX-3 de [`UX_ONBOARDING_PROPOSAL.md`](../product/UX_ONBOARDING_PROPOSAL.md). Aguarda aprovação.

## D-021 · 20/10/2026 · Condução adaptativa: a plataforma conduz, acompanha e adapta (refina D-020)

- **Origem:** Dona do produto.
- **Decisão:** o discovery é um **ciclo adaptativo**, e não um plano fixo:

  > Desafio → Plano inicial → Atividade guiada → Evidências → Análise → Próxima decisão

  O ciclo se repete até haver evidências suficientes para avançar.
  - **Papéis:** a IA define a estratégia inicial; o Methodology Engine acompanha a execução e decide quando aprofundar, buscar outra perspectiva, revisar hipóteses ou avançar.
  - **Método nos bastidores:** o método fica oculto; a interface mostra ações, sem termos técnicos.
  - **Instrumentos:** toda atividade entrega o que é preciso para executá-la (roteiro de conversa, ficha de observação, orientação para registros e indicadores, campos estruturados de evidência, reconstrução de fluxo; anexos quando autorizados).
  - **Qualidade das evidências:** o sistema distingue fato, relato, observação, hipótese e conclusão, e aponta insuficiência, contradições, perspectivas não investigadas e risco de viés. A suficiência depende do método, do contexto, da diversidade de perspectivas e do risco. Não há diagnóstico ou recomendação categórica sem sustentação.
  - **Custo:** regras determinísticas sempre que possível; novas análises da IA só em marcos da investigação, com cache, limites e controle de custo.
  - **Biblioteca metodológica:** os seis protocolos iniciais são só o corpus de partida. A arquitetura deve permitir expandir com métodos validados (Methodology Engine e RAG especialista). A IA aplica apenas protocolos disponíveis e aprovados.
  - **Abrangência:** o percurso é multissetorial e multidisciplinar e é construído para o desafio e o contexto de cada caso.
  - **Sistema, não só IA:** Methodology Engine + RAG + IA + Validação de evidências + Experience Guide, com encaminhamento a especialista quando necessário (saúde e experiência de colaboradores exigem cuidado redobrado).
- **Arquitetura proposta:** seção 8 de [`UX_ONBOARDING_PROPOSAL.md`](../product/UX_ONBOARDING_PROPOSAL.md). Aguarda aprovação.

## D-022 · 20/10/2026 · Decisões de interface e prioridade

- **Origem:** Dona do produto.
- **Interface:**
  - marca **DM | Experience Intelligence** no cabeçalho e assinatura **"by Dani Moscatelli Studio"** no rodapé;
  - nome da pessoa **obrigatório** no cadastro, com edição posterior;
  - biblioteca de ícones `lucide-react` aprovada;
  - interface visual, responsiva, acessível e orientada por tarefas, com pouco texto.
- **Cadastro do cliente:**
  - fluxo completo (conta → organização → pagamento → desafio), mantido fora do acesso público enquanto o produto é construído;
  - nos testes, a etapa de pagamento é pulada.
- **Prioridade:**
  - primeiro, o contexto organizacional mínimo de que a IA precisa;
  - depois, o UX-3 (discovery inteligente);
  - o restante do onboarding pode vir depois.
- **Altera:** o subtítulo "Dani Moscatelli Studio" do cabeçalho, ainda não publicado, sai do cabeçalho e vai para o rodapé como "by Dani Moscatelli Studio".

## D-023 · 20/10/2026 · IA ligada temporariamente para testes com dados fictícios

- **Origem:** Dona do produto. Condições dela: só a conta dela autorizada; limites ativos; desligamento imediato; nenhum serviço pago.
- **Verificado antes de ligar:**
  - lista de convidadas vazia; a única conta master é contato@danimoscatelli.com.br;
  - visitante sem login não usa a IA, e pessoas logadas não concluem uso direto;
  - limites de 3 por desafio, 20 por pessoa por dia e 100 por dia na plataforma;
  - chave do Gemini no Free Tier, sem faturamento (D-018).
- **Feito:** `ei_settings.ai_enabled = true` em 20/10/2026, às 19:40 UTC.
- **Desligar:** `update public.ei_settings set ai_enabled = false where id;` (SQL Editor do Supabase), ou pedir ao Claude.
- **Regra:** só desafios fictícios, sem nomes, empresas reais, dados pessoais, de saúde ou confidenciais (termos do Gemini para o plano gratuito). Clientes reais continuam dependendo de D-017 e D-018.
- **Conta de cliente de teste:** a dona do produto indicou `daniellemoscatelli@gmail.com`, que é dela. Adicionada à lista de convidadas em 20/10/2026, às 19:54 UTC. É a única convidada, e as duas contas são da dona do produto.

## D-024 · 20/10/2026 · UX-3a aprovado, com condições

- **Origem:** Dona do produto.
- **Aprovado:** a arquitetura da seção 8 de `UX_ONBOARDING_PROPOSAL.md` e o início do UX-3a, em incrementos pequenos e verificáveis.
- **Condições:**
  - **personalização desde o primeiro momento:** para cada desafio, a plataforma determina quais informações são necessárias, quais atividades as produzem e quais critérios indicam investigação suficiente;
  - **cada atividade apresenta:**
    - o que fazer e por que (linguagem simples);
    - onde e com quem obter;
    - como executar;
    - quais perguntas fazer ou dados observar;
    - como registrar e enviar;
    - o que fazer se não conseguir;
  - **instrumentos gerados para o desafio e o contexto da organização;** nada de roteiros universais;
  - **qualidade:**
    - avaliar a suficiência antes de concluir;
    - resposta preenchida não é informação confiável por si só;
    - reconhecer lacunas, contradições e perspectivas não investigadas;
    - a validação de formato da IA não substitui a avaliação metodológica;
  - **o plano evolui** nos marcos, sem recomeçar do zero;
  - **conduzir, não transferir:** a plataforma acompanha a execução (explica, entrega o roteiro, registra, aponta insuficiência e orienta o próximo passo). Não é uma lista de tarefas transferida ao cliente;
  - **interface:** visual, com cards, indicadores de progresso, ícones e formulários adequados a cada atividade; nem formulário extenso nem chatbot interminável; preservar a copy e as diretrizes do kit de UX.
- **Limites:**
  - `ai_per_challenge` passou de 3 para **10**, só durante os testes (aplicado em 20/10/2026); 20 por pessoa por dia e 100 por dia na plataforma, mantidos;
  - registrar o consumo por atividade;
  - não gerar de novo conteúdo já salvo;
  - **o limite não encerra a investigação:** com dados insuficientes, a plataforma informa e permite continuar depois.
- **Conta de cliente de teste:** `daniellemoscatelli@gmail.com`, da dona do produto, separada da master, sem privilégios administrativos e só com dados fictícios.
- **RAG:** `RAG_ARCHITECTURE.md` incorporado em `docs/knowledge/`, com as divergências em `docs/knowledge/RAG_DIVERGENCES.md`.
- **Avaliação do incremento:** testar 3 desafios fictícios bem diferentes (experiência do paciente, usuários de um produto digital, processos e colaboradores). Antes do próximo incremento, a dona do produto avalia principalmente **a qualidade das atividades propostas**, não só se o código funciona.
- **Publicação:** antes de publicar, apresentar os resultados dos testes e pedir autorização.

## D-025 · 21/10/2026 · Cadastro em etapas: dados pessoais, depois empresa ou negócio

- **Origem:** Dona do produto.
- **Fluxo:**
  - botão "Cadastrar" no site (fica para depois);
  - **Etapa 1 · Seus dados:** nome completo, CPF, data de nascimento, estado, cidade, telefone, e-mail e senha, editáveis depois em "Meus dados";
  - confirmação do e-mail;
  - **Etapa 2 · Empresa ou negócio;**
  - área logada, que no primeiro acesso mostra a chamada para o primeiro desafio (o primeiro discovery).
- **Nomenclatura:** "organização" passa a ser **"empresa ou negócio"** na interface (escolha da dona do produto). No banco os nomes continuam os mesmos.
- **Finalidades do CPF e da data de nascimento** (LGPD; escolha da dona do produto):
  - identificar quem aceita o contrato e os termos de uso;
  - evitar contas duplicadas;
  - confirmar a maioridade;
  - cobrança, no futuro.

  Nota fiscal, não por enquanto. O texto da tela informa essas finalidades.
- **Proteção:**
  - os dados pessoais ficam em `ei_profiles`, sem leitura direta por ninguém;
  - a pessoa vê o próprio CPF mascarado;
  - a validação é feita no banco (dígitos do CPF, maioridade, telefone, UF);
  - no cadastro, os dados seguem com a criação da conta e um gatilho os grava e **retira dos metadados**, para o CPF nunca ir para o token de acesso;
  - o gatilho só age em cadastros do produto, e contas do site não são afetadas;
  - CPF repetido gera mensagem genérica, sem revelar que já existe.
- **Master:** não precisa do perfil pessoal para entrar (não é tratada como cliente).
- **Obrigatório antes do lançamento:** termos de uso e política de privacidade do produto com essas finalidades, retenção e direitos; avaliar a criptografia do CPF no banco.
- **Complemento (21/10/2026), dona do produto:**
  - título "Crie sua conta", barra de progresso e nome da etapa abaixo;
  - campos com os padrões do site (design system, `docs/design-system/COMPONENTES.md`);
  - senha com confirmação, força e visualização;
  - rodapé igual ao do site, com copyright, no lugar de "by Dani Moscatelli Studio".
- **Pendente (P-006):** cruzar o cadastro com o formulário de contato do site.

## D-026 · 21/10/2026 · Dados pessoais com necessidade, segurança e transparência (revê D-025)

- **Origem:** Dona do produto.
- **Diretrizes:**
  1. separar o cadastro da pessoa física do cadastro da empresa;
  2. gerenciar contas pessoais com id interno e e-mail confirmado, e avaliar o CNPJ para empresas brasileiras;
  3. antes de tornar o CPF obrigatório, verificar se há necessidade real que meios menos invasivos não atendam;
  4. se o CPF for necessário, criptografia quando recuperável e HMAC com chave secreta para duplicidade;
  5. nunca enviar CPF à IA nem colocá-lo em logs ou na auditoria sem necessidade;
  6. uma pessoa pode participar de várias empresas sem contas duplicadas;
  7. preparar os requisitos dos Termos de Uso e da Política de Privacidade (finalidades e bases legais), com a informação disponível desde os testes;
  8. registrar na documentação de arquitetura, segurança e produto.
- **Estado verificado (21/10/2026):** nenhum CPF armazenado; a migração do perfil pessoal (D-025) nunca foi aplicada. Detalhes em `docs/security/DADOS_PESSOAIS.md`.
- **Análise:** o CPF não é necessário para impedir duplicidades nesta fase. As contas já são únicas por e-mail confirmado, as empresas devem usar o CNPJ, e a maioridade pode ser declarada.
- **Suspenso até nova decisão:** CPF e data de nascimento obrigatórios no cadastro (D-025). A migração `20261021100000` e o formulário **não serão aplicados ou publicados** nessa forma.
- **Proposta:** ver P-007.
- **Estado e cidade (21/10/2026):** a dona do produto decidiu mantê-los obrigatórios, porque são importantes para a análise posterior do perfil de clientes. Essa finalidade precisa aparecer no aviso de privacidade e na política, com base legal declarada (ver `docs/legal/`).

## D-027 · 21/10/2026 · P-007 aprovada: cadastro sem CPF

- **Origem:** Dona do produto ("Sim, aprovo a P-007").
- **Decisão:**
  - sem CPF e sem data de nascimento;
  - caixa "Declaro que tenho 18 anos ou mais";
  - CNPJ opcional na empresa ou negócio, validado e único;
  - aviso de privacidade da fase de testes no cadastro ("Como usamos seus dados"), com aceite obrigatório registrado com data e versão (`testes-2026-10-21`);
  - CPF só no futuro, se houver necessidade, com criptografia e HMAC (`docs/security/DADOS_PESSOAIS.md`).
- **Estado:** implementado e testado, **não aplicado no banco e não publicado**. Ver o Implementation Log de 21/10/2026.

## D-028 · 21/10/2026 · Corpus inicial de protocolos incorporado como rascunho

- **Origem:** Dona do produto (envio do arquivo `05-corpus-inicial-protocolos-v0.1.json`).
- **Decisão:**
  - o arquivo foi incorporado sem alteração em `docs/knowledge/protocols/`;
  - os 6 protocolos são **rascunhos iniciais, não aprovados para produção** e não são metodologia definitiva;
  - não serão recriados do zero;
  - serão aprofundados com as fontes do RAG e a validação da dona do produto como especialista;
  - a arquitetura continua extensível para novos métodos de Service Design, UX Research, CX, Business Design, operações e outras disciplinas.
- **Compatibilidade:** `docs/knowledge/PROTOCOLS_COMPATIBILITY.md`.
  - **Esquema do RAG:** os 6 protocolos têm todos os 19 campos obrigatórios.
  - **Methodology Engine:** formato de id adotado do corpus; lacunas L1 a L8 registradas para a curadoria (instrumentos, critérios de suficiência, tipo de evidência, fase, vocabulário das etiquetas, entradas, um termo de jargão, cuidados específicos).
- **Nenhuma alteração** de código ou banco.

## D-029 · 21/10/2026 · Cadastro aprovado e P-008 aprovada

- **Origem:** Dona do produto ("Podemos aprovar o cadastro e usar os 6 protocolos, ainda em rascunho, nos testes da IA").
- **Decisão:**
  - cadastro em etapas aprovado para publicação (D-025, D-026, D-027): migrações `20261021090000` e `20261021100000` aplicadas no Supabase em 21/10/2026;
  - P-008 aprovada: nos testes da IA do UX-3a, os 6 protocolos do corpus v0.1 são usados como estão, como catálogo `draft`, só com dados fictícios, com instrumentos gerados pela IA dentro dos passos e cuidados de cada protocolo, marcados como rascunho para avaliação, e as lacunas L1 a L8 no relatório de qualidade. Produção continua exigindo protocolos `approved`.
- **P-006:** a dona do produto detalhou o pedido (contato do site vinculado ao perfil e desafios organizados em projetos). Registrado como P-009, aguardando proposta e aprovação.

---

## D-030 · 16/11/2026 · Padrões do site levados ao design system

- **Origem:** Dona do produto ("Verifique se isso deve ser levado para o design System" e "Sim, pode fazer"), depois de padronizar no site os accordions, o cabeçalho das gavetas, as descrições de seção e as sombras.
- **Decisão:**
  - cabeçalho de janelas e gavetas sem linha divisória, com fundo graphite-50 e degradê sutil até o conteúdo; aplicado à `Janela` do produto, que replica esse padrão do site;
  - accordion único do site (estilo das Dúvidas frequentes da Rede de Parceiros) registrado no design system para uso futuro; o produto ainda não tem accordion;
  - regras de tipografia (descrição de seção em 14 px no celular) e de sombra (cards com `--shadow-ds-md`, brilho vermelho só em botões) registradas.
- **Fora do design system:** a linha do tempo animada e os itens que surgem ao rolar ficam como recursos das páginas do site, não componentes do produto.
- **Trade-off:** o degradê ocupa um pouco mais de altura no topo da janela (padding inferior de 26 px) em troca da transição sem linha, igual à do site.

---

## D-031 · 16/11/2026 · Rastreamento dos e-mails da Rede de Parceiros (site)

- **Origem:** Dona do produto: saber quando cada integrante abre o comunicado da galeria, ser notificada e ver isso no perfil. Respostas: abertura e cliques; aviso no painel (sino) e no perfil; frase na Política de Privacidade aprovada.
- **Decisão:**
  - os e-mails do convite da galeria e dos comunicados registram entrega, abertura e clique pelos avisos (webhook) do Resend, gravados por e-mail enviado em `email_envios`, associado ao cadastro;
  - aviso no sino da área restrita na primeira abertura e no primeiro clique de cada e-mail; o aviso sai quando o perfil é aberto;
  - Política de Privacidade passa a informar o registro de entrega, abertura e acesso aos links.
- **Limites conhecidos:** a abertura é estimativa (Apple Mail abre sozinho; bloqueio de imagens esconde aberturas); o clique é o sinal confiável; só vale para e-mails enviados depois da ativação.
- **Segurança:** avisos aceitos só com assinatura válida do Resend (segredo `RESEND_WEBHOOK_SECRET_RASTREIO` nos segredos do Supabase, separado do `RESEND_WEBHOOK_SECRET` das respostas de contato, nunca no código); tabelas com RLS só para a administradora; e-mails que não são da rede são ignorados.

---

## D-032 · 17/11/2026 · Padrão de interface e interação por iniciativa própria

- **Origem:** dona do produto: "não quero mais ter que solicitar, já tem que ser propositiva do seu lado".
- **Decisão:** toda página, tela ou funcionalidade, do produto ou do site do estúdio, nova ou refeita, traz por iniciativa do Claude, sem pedido:
  - UX, UI e UX writing de qualidade;
  - motion design (transições, microinterações, retorno visual a cada ação, respeitando "menos movimento");
  - design de interação (mockups funcionais, simulações de cenários, demonstrações animadas, elementos que reagem ao uso);
  - visual bonito e moderno dentro do design system;
  - entrega funcionando e testada, com capturas, inclusive no celular.

  Regra registrada no `CLAUDE.md` (seção "Padrão de interface e interação"), igual à do projeto FindLook.
- **Limites:** a iniciativa vale para a forma (visual, movimento, interação e textos de interface). Não vale para criar conteúdo, dados ou funcionalidades novas, que continuam sendo perguntados antes. Animação nunca prejudica acessibilidade, desempenho ou clareza.

---

## D-033 · 23/11/2026 · Pesquisa pública Moda em Curitiba (site)

- **Origem:** dona do produto: pesquisa aberta ao público, no estilo do cadastro de parceiros, com visão analítica no painel (Projetos > Pesquisas), link para compartilhar, botão para tirar do ar e notificação a cada resposta. Especificação da experiência e questionário revisado (10 perguntas) enviados por ela.
- **Decisão:**
  - respostas e contatos de quem pede novidades em tabelas separadas (`pesquisa_respostas` e `pesquisa_interessados`), com identificadores diferentes e sem ligação entre si; contatos nunca aparecem nos gráficos;
  - participações encerradas pelas perguntas 1 e 2 também são gravadas (só com as respostas até ali), para medir quem ficou fora do público; perguntas 3 a 10 analisadas só nas completas;
  - um único arquivo de perguntas (`supabase/functions/pesquisa/questionario.json`) alimenta a página, a validação no servidor e o painel;
  - destaques do painel calculados dos próprios números, sem IA; relato guardado exatamente como enviado;
  - consentimento salvo com data, horário, versão e texto; exclusão e cancelamento pelo e-mail de contato e pelo botão Excluir no painel.
- **Trade-offs:** o identificador do envio evita duplicar a mesma participação (atualizar a página, tocar duas vezes), mas não impede que a mesma pessoa responda de novo em outro aparelho; o tempo de 3 a 5 minutos ainda precisa ser validado em teste real.

## D-034 · 23/11/2026 · Pesquisa Moda em Curitiba: identificação no início e uma participação por pessoa (site)

- **Origem:** dona do produto: a pesquisa deve aceitar uma resposta por pessoa. Ela pediu identificação no início com aviso da LGPD, a mesma identificação usada para os avisos do lançamento, e vantagens exclusivas para quem participa. Escolhas dela: nome, e-mail e WhatsApp obrigatórios; bloqueio por e-mail ou WhatsApp repetido; texto "vantagens exclusivas" (sem prometer desconto).
- **Decisão:**
  - nome, e-mail e WhatsApp são pedidos antes da primeira pergunta, com aviso da LGPD e confirmação de leitura (data, versão e texto guardados); o servidor confere antes das perguntas e de novo no envio;
  - os dados ficam na própria resposta (`pesquisa_respostas`), com índices únicos por pesquisa para e-mail e WhatsApp; isso substitui a separação entre respostas e contatos de D-033;
  - excluir a resposta no painel libera o e-mail e o WhatsApp para responder de novo;
  - o bloqueio por aparelho sai: o aviso de "já concluída" vale só para a sessão do navegador;
  - no fim, "Sim" para os avisos é a autorização (texto e versão próprios) e copia o contato para `pesquisa_interessados`, que continua alimentando a aba Interessados;
  - a identificação fica só na sessão do navegador; no rascunho local de 30 dias ficam apenas as respostas.
- **Trade-offs:** a participação deixa de ser anônima para a equipe (os resultados continuam sendo analisados e divulgados em conjunto). Uma pessoa com outro e-mail e outro WhatsApp ainda consegue responder de novo. A conferência antes das perguntas revela se um e-mail ou WhatsApp já participou.

## D-035 · 23/11/2026 · E-mails enviados direto para contato@ no painel (site)

- **Origem:** dona do produto: ver na página Contatos, com tag, as mensagens do formulário e os e-mails enviados direto para contato@danimoscatelli.com.br; só os que chegarem daqui pra frente; sem custo; aviso no Gmail dela.
- **Decisão:** ler a caixa da Hostinger por IMAP a cada 5 minutos (gratuito, sem mudar o MX nem a caixa), em modo só leitura, com a senha guardada como segredo do Supabase e cadastrada pela própria dona. E-mail de remetente sem conversa vira contato com origem "email"; de remetente com conversa entra no histórico dela. Avisos do próprio site são ignorados para não duplicar. O aviso de e-mail novo usa o Resend que o site já usa, e o endereço dele fica só no banco.
- **Trade-offs:** até 5 minutos de atraso; anexos não são copiados (ficam na caixa, com aviso na mensagem); newsletters e outros e-mails automáticos que caírem na caixa de entrada também aparecem; se a senha da caixa mudar, o segredo precisa ser atualizado (o erro fica registrado em `caixa_email_estado`). Alternativa descartada: encaminhar a caixa para o recebimento do Resend, que dependeria da cota do plano.

---

## D-038 · 23/11/2026 · DM | Experience Intelligence sai do Netlify para o Cloudflare Pages

- **Decisão da dona do produto:** levar o app (app.danimoscatelli.com.br) para o Cloudflare, onde já ficam o site do estúdio e o FindLook. A conta do Netlify está com pagamento atrasado e com as publicações pausadas.
- **Acesso:** continua fechado. Antes de qualquer página, o app pede usuário e senha (`apps/experience-intelligence/functions/_middleware.js`, segredo `SITE_SENHA` no Cloudflare; usuário `dani` ou `SITE_USUARIO`). Depois vem o login por convite do próprio app. Sem o segredo, o app fica fechado.
- **Aviso de privacidade:** onde dizia "Netlify: hospedagem do aplicativo", agora diz "Cloudflare". Por isso a versão passa a `testes-2026-11-23`, e quem já aceitou recebe o pedido de novo aceite.
- **Desligamento do Netlify:** só depois que o app estiver funcionando no Cloudflare. O projeto antigo do FindLook no Netlify (`helpful-meerkat-e4c2aa`) também é desligado.

## D-036 · 23/11/2026 · Pesquisa Moda em Curitiba: pergunta 4 com três notas (site)

- **Origem:** dona do produto: a pergunta 4 passa a ter três notas de 0 a 10 (Qualidade, Estética e Correspondência com o que eu procurava). Ela escolheu usar a média das três nos cruzamentos e pediu que a correspondência também fosse tratada separadamente, por ser o dado que mais interessa.
- **Decisão:** a "nota geral" de cada pessoa é a média dos três aspectos. Ela substitui a antiga nota única nos cruzamentos da Inteligência, e a correspondência aparece ao lado em cada cruzamento e num cartão próprio por canal. Respostas antigas com nota única continuam contando como nota geral.
- **Trade-offs:** a média esconde diferenças entre os aspectos; por isso o card da pergunta 4 mostra a média de cada um.

## D-039 · 23/11/2026 · Menu lateral recolhível, perfil no cabeçalho e cabeçalho branco nos painéis (site)

- **Origem:** dona do produto (mesmo padrão em construção no design system da FindLook).
- **Decisão:**
  - nos painéis, o menu lateral pode ficar expandido (ícone e nome) ou recolhido (só ícones, 72px), a partir de 1024px; abaixo disso, continua o menu que abre pela esquerda;
  - o perfil (foto, nome, Configurações e Sair) fica sempre no cabeçalho, à direita do sino, nunca no menu lateral;
  - o cabeçalho do painel é branco, como o menu lateral, com borda inferior fina; o conteúdo continua no cinza claro.
- **Escolha do Claude (forma):** com o menu recolhido, os subitens abrem num painel ao lado do ícone principal (mouse e foco), em vez de virarem ícones próprios: os subitens não têm ícone no design system e criar ícones novos fugiria dele; o painel mostra o nome do grupo, mantém a ordem do Tab e fecha com Escape.
- **Trade-offs:** o painel some ao tirar o mouse ou o foco; quem só usa o toque não recolhe o menu (recolher existe só a partir de 1024px).

## D-040 · 23/11/2026 · A área restrita consome o Design System Dani Moscatelli (site)

- **Origem:** dona do produto: "tudo deve consumir o Design System".
- **Decisão:** a área restrita (`public/admin/`) deixa de ter cores e padrões escritos à mão e usa os tokens do DS a partir de uma cópia do `theme.css`, sincronizada com aprovação (mesma rotina da FindLook: cópia diária, build, pull request para a dona do produto aprovar, issue em caso de falha).
- **Escolhas do Claude (forma):** o arquivo do DS é usado como está, sem Tailwind (o navegador ignora os blocos do Tailwind); botões, campos, abas e selos seguem os componentes do DS; nos gráficos, o lado "fácil" da matriz fácil × difícil usa os tons 5 e 6 e o neutro, e o lado "difícil" (o foco) os tons 1 e 2, porque o DS não tem paleta divergente; escalas com 5 passos começam no tom 7.
- **Trade-offs:** o `?v=` do `theme.css` precisa mudar a cada sincronização (o PR lembra); o anel de foco do DS (`--ring`, vermelho a 35%) e o hover do botão principal (`--primary-hover` igual ao `--primary` no tema claro) vêm do DS como estão; se precisarem de mais contraste, a mudança é feita no DS.

## D-041 · 23/11/2026 · Painel com a casca do site do DS, cards só com borda e faixa de cabeçalho (site)

- **Origem:** dona do produto (terceira rodada de ajustes da área restrita).
- **Decisão:** o painel segue a casca do site do Design System: cabeçalho branco na largura toda, com o logo à esquerda e notificações e perfil à direita; menu lateral abaixo dele, com o botão "Menu" no topo, grupos com seta e subitens numa linha-guia, item ativo rosa claro com texto vermelho, e o trilho recolhido só com ícones. Cards sobre o fundo `--background` só com borda, sem sombra parada. Cards com cabeçalho ganham a faixa `--graphite-100`.
- **Trade-offs:** larguras passam a ser as do site do DS (240px e 64px, antes 248px e 72px); o guia de cards do DS ainda indica "borda e sombra suave" para card sobre fundo cinza claro, o que diverge desta decisão (a mudança no DS fica com a dona do produto).

## D-042 · 23/11/2026 · Divisor no cabeçalho do card, hover mais claro e desabilitado do DS (site)

- **Origem:** dona do produto (quarta rodada de ajustes dos painéis).
- **Decisão:** o cabeçalho do card não tem faixa cinza; é separado do conteúdo por uma linha fina que some nas pontas. O hover de linha ou item dentro do card é bem claro e sutil: token `--row-hover` do DS (metade do `--graphite-50` sobre o card), decisão revista na quinta rodada. No card rosa da Início, o "não lidas" do canto sai por repetir a informação. O botão desabilitado usa o fundo `--graphite-100`. O menu lateral empurra o conteúdo, nunca o cobre (no DS e na área restrita). As mudanças de token foram feitas no DS (branch `claude/ajustes-painel`) e trazidas pela sincronização, sem editar a cópia.
- **Trade-offs:** a área restrita fica, por enquanto, com o `theme.css` de uma branch do DS ainda não publicada; ao publicar o DS, a sincronização diária volta ao `main` e o `?v=` precisa mudar.

## D-043 · 23/11/2026 · "Novo e-mail" na área de contatos, para qualquer endereço e com anexos de qualquer tipo (site)

- **Origem:** dona do produto. Escolheu:
  - o botão "Novo e-mail";
  - qualquer tipo de arquivo;
  - manter a assinatura atual;
  - as respostas da pessoa aparecem como conversa.
- **Decisão:**
  - O e-mail novo é gravado em `contatos` com `origem = 'enviado'` e o selo "Enviado". Assim, o histórico, as respostas recebidas e a reunião funcionam como nas outras conversas.
  - O envio usa a mesma função e a mesma assinatura das respostas, pelo remetente contato@danimoscatelli.com.br.
  - Anexos de qualquer tipo, até 10 por e-mail e 20 MB no total, no bucket privado `anexos`, que só a administradora lê.
- **Trade-offs:**
  - Aceitar qualquer tipo de arquivo amplia o que fica guardado no bucket. Ele continua privado e restrito à administradora.
  - Os e-mails enviados contam como conversas na lista, que passa a dizer "conversas" em vez de "mensagens recebidas".

## D-044 · 23/11/2026 · Pesquisa de moda inclui a Região Metropolitana; cidade e bairro no perfil (site)

- **Origem:** dona do produto.
- **Decisão:**
  - Quem mora em Curitiba ou na Região Metropolitana participa; só "Outra cidade" encerra.
  - Quem é da Região Metropolitana responde a 1.1, sobre comprar em Curitiba.
  - No perfil, a cidade é sempre perguntada e o bairro só para Curitiba ("não preciso saber o bairro da região metropolitana").
- **Fontes:**
  - 29 municípios da Região Metropolitana: AMEP, página "Municípios da Região Metropolitana de Curitiba", consultada em 23/11/2026.
  - 75 bairros e 10 regionais: "Administrações Regionais de Curitiba" (Prefeitura, 2017), conferido com "Curitiba: caminhos que educam" (SME, 2022).
  - O site da Prefeitura bloqueou a leitura automática; não foi possível conferir uma versão de 2025/2026.
- **Trade-offs:**
  - O Campo Comprido fica em Santa Felicidade, mas a parte sul pertence à regional Portão. O agrupamento por regional é aproximado nesse bairro.
  - O código `fora_de_curitiba` continua nos dados e passa a significar "fora de Curitiba e da Região Metropolitana".

## D-045 · 23/11/2026 · Alertas no padrão novo e cores de aviso e erro do DS Dani Moscatelli (site)

- **Origem:** dona do produto, ao aprovar o "Alerta com ação" e a opção B de cores no DS Dani Moscatelli (`697a765`).
- **Decisão:**
  - A área restrita recebe o `theme.css` do DS na versão `697a765`: o aviso passa a laranja amarelado (`#F0A020`) e o erro fica mais rosa (`#D9416E`); entram os tokens de texto `--warning-text`, `--success-text`, `--info-text` e `--error-text`.
  - Onde a área restrita usava `--warning` como cor de texto ou ícone, passa a usar `--warning-text`, porque o laranja amarelado não dá leitura sobre fundo claro:
    - Parceiros: `.tp-gal.wait`, `.ai-stale`, lacunas da IA (`--ai-av`), `.pcs-fit`, `.pc-fit` e o número da linha do tempo (`.tl-mark span`, com `--c-texto`);
    - Pesquisas: `.pa-dest-amostra` e o ícone de atenção.
- **Contraste:** `#935E0A` sobre o fundo de aviso dá 4,9:1 e no branco 5,5:1.
- **Trade-offs:** o ponto decorativo do selo pendente (`.badge.pend`) continua em `--warning`, porque não é texto.

## D-046 · 23/11/2026 · Contatos com abas Recebidos e Enviados; e-mail para vários destinatários, com Cc e Cco (site)

- **Origem:** dona do produto. Pediu:
  - separar enviados de recebidos em duas abas;
  - enviar com cópia, cópia oculta e para vários destinatários;
  - a janela no centro da tela, e não na lateral.
- **Decisão:**
  - A conversa guarda a lista de destinatários e as cópias. As respostas seguintes vão para os mesmos destinatários e cópias.
  - A cópia oculta vale só para o primeiro envio, para não expor nem incluir essas pessoas na conversa.
  - Limite de 20 endereços por envio.
- **Trade-offs:**
  - `contatos.email` continua com o primeiro destinatário, para não mudar a busca e a importação da caixa.
  - Uma resposta de alguém em cópia chega pela conversa, mas a conversa continua identificada pelo primeiro destinatário.

## D-047 · 23/11/2026 · App DM | Experience Intelligence consome tokens e componentes do DS Dani Moscatelli, com atualização diária

- **Origem:** dona do produto, 23/11/2026: "app EI consome tokens e componentes do DS Dani Moscatelli, com atualização diária" (escolheu "Tokens e componentes", não só os tokens).
- **Decisão:** o app (`apps/experience-intelligence/`) deixa de ter cores e componentes visuais feitos à mão. Usa Tailwind v4 com os arquivos do DS (`index.css`, `fonts.css`, `tailwind.css` e `theme.css`, mapeamento `@theme inline`) e os componentes `ui/` do DS (botão, campo, área de texto, rótulo, caixa de seleção, campo de senha, card, alerta, badge, progresso, avatar, menu suspenso, painel lateral, título, selo e, desde a versão `697a765`, o alerta com ação). Os arquivos são cópias listadas em `design-system/arquivos.txt`, atualizadas pela mesma rotina diária do site, que agora também roda tipos, lint, testes e build do app antes de abrir o pull request.
- **Escolhas do Claude (forma):**
  - nenhum componente copiado importa algo exclusivo do site do DS (como o `i18n`); por isso não foi preciso nenhum módulo de compatibilidade;
  - o Next descarta o `@import url(...)` externo do `fonts.css`; o `layout.tsx` lê o endereço das fontes da própria cópia do `fonts.css` e carrega por `<link>`, então muda junto com a sincronização;
  - as telas seguem a casca de painel do DS: cabeçalho branco na largura toda, perfil no cabeçalho (menu suspenso do DS no lugar da barra lateral), fundo cinza claro, cards só com borda e título da página fora dos cards;
  - seleções usam o select nativo no padrão da página Formulários do DS (o `ui/select` do Radix não aceita a opção vazia "Selecione" e troca o seletor nativo do celular);
  - o aviso de privacidade abre no painel lateral do DS (o `ui/dialog` tem o botão fechar com o texto "Close", em inglês, para leitores de tela);
  - o medidor de força da senha mantém as regras e os textos do app (`padroes.ts`), com as barras e os checks do campo de senha do DS.
- **Atualização (23/11/2026, DS `697a765`):** o app recebe o padrão novo de alertas (ícone com base) e as cores novas de aviso e erro do DS (D-045). Textos e ícones de erro do app passam ao token `--error-text` (a mensagem de erro dos campos usava `--primary-text`, que só coincidia com o erro enquanto o erro era o vermelho da marca); os ícones das mensagens seguem os do DS (aviso: círculo com exclamação; erro: triângulo). O `AlertaComAcao` passa a ser copiado, para quando um alerta do app pedir uma ação; hoje nenhum pede.
- **Trade-offs:** cada sincronização do DS pode mudar a aparência do app; os testes pegam erros de tipos e de build, não problemas visuais, então a dona do produto confere as telas antes de aprovar o PR. Itens que faltam no DS (rodapé sem "Preferências de cookies", select nativo como componente, "Fechar" em português no `ui/dialog`) ficam para decisão no DS, sem solução inventada no app.

## D-048 · 24/11/2026 · App DM | Experience Intelligence em stand-by

- **Origem:** dona do produto ("vamos deixar o app em stand-by por enquanto e quando eu retomá-lo você me notifica da tarefa de adequação").
- **Decisão:** nenhum trabalho novo no app até ela retomá-lo. O app segue no ar (Cloudflare Pages, com senha) e recebe a atualização diária do DS.
- **Ao retomar:** avisar a dona do produto da adequação pendente, a atualização do Next.js por causa de uma falha de segurança conhecida. O aviso está no `CLAUDE.md`, para qualquer sessão ver.

## D-049 · 27/11/2026 · Consumo obrigatório do design system por qualquer conversa e agente

- **Origem:** dona do produto ("quem está sendo o cérebro disso sou eu… gasta token à toa fazendo algo diferente do que já foi desenhado no DS").
- **Decisão:** regra fixa no `CLAUDE.md`: consultar o catálogo do DS antes de criar qualquer elemento visual e usar o componente ou template existente; se não existir, parar e perguntar; nada de valores ou componentes à mão; toda tarefa delegada leva a regra e o relatório diz qual componente cada peça usa; conferir antes de mostrar capturas.
- **Próximos passos:** catálogo gerado automaticamente nos dois DS e sincronizado com os projetos; conferência automática.

## D-050 · 27/11/2026 · Componente que falta é criado no DS, de forma formal e documentada

- **Origem:** dona do produto ("toda vez que eu pedir uma tela X… a primeira coisa é consultar o DS… se algo diferente for pedido que não esteja no DS, ambos os projetos têm autonomia para criar esse componente e enviá-lo para o DS de maneira formal e documental. Não podemos ter mais furos").
- **Decisão:** toda tela começa pela consulta ao DS. Se faltar algo, o projeto cria o componente dentro do DS, com a branch `componente/<nome>`, o componente em `ui/`, a documentação, o changelog, o catálogo e o registro em `propostas/`. O produto só o usa depois da sincronização, nunca como cópia local. Substitui o "parar e perguntar" da D-049.

## D-051 · 27/11/2026 · Área restrita refeita em React, com os componentes do DS, em lotes por tela (site)

- **Origem:** dona do produto: a área restrita (`/admin/`) passa a ser feita em React para usar os componentes reais do Design System Dani Moscatelli, porque as telas novas em HTML saíam fora do DS (cards com sombra no fundo cinza, bases de ícone com cores trocadas, linhas do tempo e cards de número feitos à mão). E, sobre a publicação: "Migração para o DS em lotes por tela. Lotes sem mudança visível podem ser publicados pelo Claude depois de todos os testes, da conferência e das capturas antes e depois, com resumo e imagens enviados à dona do produto em seguida. Lotes com mudança visível são aprovados por ela antes, com um 'sim' por lote."
- **Decisão:**
  - app em `apps/area-restrita/` (Vite 6, React 18.3 e Tailwind 4.1.12, as mesmas versões do DS), publicado no mesmo projeto do Cloudflare Pages do site: o `npm run build` da raiz também compila o app;
  - corte página a página por `apps/area-restrita/src/rotas.json`: "previa" serve a página em React em `/admin/app/<página>`; "publicada" a coloca no lugar da de HTML em `/admin/<página>` (só no build; a de HTML sai do repositório depois). As páginas de HTML continuam até cada uma ser substituída;
  - mesma conta, mesma sessão e mesmas chaves de armazenamento das páginas de HTML (entrar numa vale para a outra);
  - pasta `ui` inteira do DS sincronizada (o script do site passou a aceitar pastas e `excluir`, como o da FindLook);
  - conferência de conformidade com o DS (`npm run conformidade`, a da FindLook com paleta pink e sombra parada proibidas) em zero desde o primeiro dia, também na rotina diária do DS;
  - **as páginas em React mudam a aparência, então todo lote desta migração precisa do "sim" da dona do produto antes de publicar**; o merge da fundação publica só a prévia em `/admin/app/`.
- **Feito no branch `claude/admin-react` (sem publicar):** fundação, casca provisória com o `sidebar` do DS, login e a Início em prévia. Plano, ordem das páginas e estimativas em `docs/engineering/ADMIN_REACT.md`.
- **Trade-offs:** o build do site passa a depender do app (o workflow testa o app antes do PR); a casca aprovada (D-039, D-041), o card de número e o ícone com base de estado não existem como componentes no DS Dani Moscatelli (existem no DS da FindLook): a fundação usa o `sidebar` e o `Card` do DS e a diferença aparece nas capturas até as peças chegarem ao DS pelo processo formal (D-050); o `Button` principal e o `Badge` padrão do DS ficam em 4,2:1 de contraste (abaixo do AA), decisão no DS.

## D-052 · 27/11/2026 · Início da área restrita em React publicada (lote 1 da D-051)

- **Origem:** a dona do produto aprovou o desenho da Início em React e delegou a publicação (27/11/2026). O DS Dani Moscatelli publicou no `main` (`cb5847c`) as peças do painel (`painel-shell`, `painel-cabecalho`, `painel-dados`, `ChipDeEstado`, `BarraDeComposicao`, `MenuLateral grudarAbaixoDe`), as correções de alinhamento no celular e as cores aprovadas.
- **Decisão:**
  - `apps/area-restrita/src/rotas.json`: `"inicio": "publicada"`. O build grava a Início em React em `/admin/` (no lugar da de HTML, só no `dist`); as outras páginas continuam as de HTML até cada lote;
  - sincronização da área restrita pelo `main` do DS (`versao.txt` = `cb5847c`); o app Experience Intelligence fica de fora (stand-by, D-048): os arquivos dele continuam como no `main` do site;
  - páginas de HTML que continuam no ar: item ativo do menu no rosa do meio (`--primary-suave`, #FCEEEE), a regra de selecionado de 27/11/2026, e `?v=` novo no `theme.css` e no `admin.css` para o navegador não usar a versão antiga.
- **Voltar atrás:** trocar `"publicada"` por `"previa"` no `rotas.json`; o próximo build volta a servir a Início de HTML. A página `public/admin/index.html` só sai do repositório na limpeza (lote A9), depois de conferida no ar.
- **Trade-offs:** durante a migração, a pessoa alterna entre a Início em React e as páginas de HTML (aparências próximas, recarga ao trocar de página).

## D-053 · 27/11/2026 · Site público refeito em React com os componentes do DS, página por página (site)

- **Origem:** objetivo da dona do produto de o site e a área restrita consumirem 100% o Design System Dani Moscatelli (decisões de 27/11/2026). O site público consumia 0% do DS: nenhuma página carregava o `theme.css` nem componentes, o `menu.css` copiava valores do DS à mão e as páginas tinham milhares de cores soltas e estilos em linha. A dona do produto delegou a escolha de como o site consome o DS.
- **Decisão:** levar as páginas para React com os componentes do DS, uma de cada vez, como a área restrita (D-051), mantendo endereços, textos, cabeça (título, descrição, canonical, compartilhamento) e comportamento:
  - app próprio em `apps/site/` (Vite 6, React 18.3 e Tailwind 4.1.12, as versões do DS), no mesmo projeto do Cloudflare Pages: o `npm run build` da raiz também compila o app (`build:site`);
  - o build grava o HTML pronto de cada página (renderização no servidor só no build) e o navegador só liga o React nele: bom para buscadores e para a primeira pintura;
  - corte por `apps/site/src/rotas.json`: "previa" serve a página em `/site/previa/<caminho>` (sem indexação); "publicada" a coloca no lugar do HTML no mesmo endereço (só no `dist`; o HTML sai do repositório depois, num commit próprio); a cabeça de cada página fica no mapa e um teste compara com a do HTML;
  - pasta `ui` inteira do DS sincronizada, conformidade com o DS em zero (`npm run conformidade`), teste do app na rotina diária do DS;
  - `scripts/comparar-dist.mjs`: o dist do site precisa continuar igual byte a byte fora do app e das páginas publicadas;
  - aviso de cookies e WhatsApp das páginas em React vêm do DS (`AvisoCookies`, `BotaoWhatsApp`), com a mesma chave de cookies do `analytics.js` e a mesma regra de medição.
- **Alternativa descartada:** o DS publicar uma camada de CSS e HTML para as páginas estáticas (duplicaria o DS e manteria peças à mão).
- **Publicação:** a dona do produto delegou a publicação dos lotes (decisões de 27/11/2026: autonomia total para finalizar os DS e publicar, sem parar para aprovação). Cada lote só vai ao ar depois de todos os testes, da comparação do dist e das capturas antes e depois. A limpeza (S0) não muda nada no ar.
- **Feito (branch `claude/site-ds`, publicado no mesmo pull request):** S0 (app React antigo apagado, dist igual byte a byte); fundação do app; S7: 404 e descadastro publicadas, privacidade em prévia (falta a `Prosa` no DS). Plano, lotes S1 a S8 e lacunas do DS em `docs/engineering/SITE_REACT.md`.
- **Trade-offs:** o build do site passa a instalar e compilar mais um app (mais tempo de build); a 404 e o descadastro passam a carregar o CSS e o JavaScript comuns do site em React (28 kB e 56 kB comprimidos, em cache entre as páginas); durante a migração, convivem as peças comuns em HTML e em React; as páginas grandes dependem de peças que ainda faltam no DS (cabeçalho do site, cadastro em etapas, cards de depoimento e de artigo, entre outras) e não serão feitas à mão.
- **Lote S3 (página inicial, 27/11/2026, branch `claude/site-ds-2`):** `/` em React com o DS e publicada; cabeça igual à do HTML, agora com os dados estruturados (schema.org) no mapa (`cabeca.jsonld`); "Notificar lançamento" com a mesma tabela (`notificacoes_lancamento`, só o e-mail), as mesmas mensagens e o mesmo evento. Diferenças de forma: rótulo visível no campo de e-mail; alinhamento à esquerda no celular (uma borda só); duas colunas no hero a partir de 1280 px; setas dos logos trocadas pelo botão Pausar da `FaixaDeLogos` (WCAG 2.2.2). Apagados no mesmo lote: `projeto-piloto/index.html`, `src/projeto-piloto.ts`/`.css` (e a entrada no `vite.config.ts`) e `public/privacidade/index.html`, já publicadas e conferidas; as cópias ficam em `apps/site/tests/referencia/` só para os testes.
- **Lote S4 (Rede de Parceiros, 27/11/2026, branch `claude/site-ds-2`):** `/rede-parceiros/` em React com o DS e publicada; mesma cabeça, textos, links e eventos; o cadastro abre no `SidePanel` com a página do cadastro dentro (como a janela de antes). Diferenças de forma: a roda do ecossistema vira etiquetas e cards; a simulação vira a `Simulacao` do DS em 4 etapas, sem campos de mentira; a galeria continua oculta. Apagados: `index.html`, `src/em-breve.ts`/`.css` e `public/inicio/ie3-secoes.*` (Início conferida no ar).
- **Lote S5 (cadastro de parceiro, 28/11/2026, branch `claude/site-ds-s5s6`):** `/rede-parceiros/cadastro/` em React com o cadastro em etapas do DS e publicada; as mesmas 40 perguntas, regras, mensagens, tabela `cadastros`, consulta de e-mail já cadastrado, rascunho, telas finais, evento e aviso `dm-fechar-cadastro` (o Esc dentro da gaveta fecha a gaveta). O app do site passa ao DS `0685afb`, e saem os contornos que o DS corrigiu (`LOGO_CORRIGIDO`, respostas do acordeão no HTML à mão, link de pular feito no site). Autorizar galeria continua em HTML até o DS ter o `RecorteDeFoto` (especificação em `SITE_REACT.md`, seção 6e). Trade-off: a introdução do cadastro, que nunca aparecia, não foi levada. S6 (pesquisa) não feito neste lote.
- **Lote S6 (pesquisa de moda, 28/11/2026, branch `claude/site-ds-s6-pesquisa`):** parado. A classificação (perguntas 2 e 5) e as notas de 1 a 10 (pergunta 4) não têm componente no DS; pela regra, não são feitas à mão no site. A pesquisa continua em HTML até o DS ter `EscolhaOrdenada` e `EscalaDeNotas` (especificações em `SITE_REACT.md`, seção 6f). Trade-off: a pesquisa segue fora do DS por mais tempo, em troca de não criar duas peças à mão que depois teriam de ser refeitas.
- **DS `27ff621` no site e na área restrita (28/11/2026, branch `claude/site-ds-sync-27ff621`):** as peças que o DS ganhou com o site (`DiagramaDeEcossistema`, `MockDeCampo`, `Confete`/`EstadoFinal comemorar`, `Input prefixo`, `Label obrigatorio`, `FaixaDeLogos silhueta`, `AvatarCircles decorativo`, `Button quebra`, `Simulacao` com primeira pintura estável, `AvisoProjeto` sem estilo dentro) substituem os contornos do site e devolvem o que a migração tinha perdido: a roda do ecossistema e os campos da simulação na Rede de Parceiros; o confete, o "https://" fixo e a política numa janela no cadastro de parceiro. O texto da política virou um componente só (`compartilhado/TextoDaPolitica.tsx`), usado pela página e pelas janelas. Trade-off: o X do `Dialog` do DS tem área de toque pequena; a janela tem também o botão "Fechar" de 44 px. O app Experience Intelligence não foi sincronizado (fora do escopo agora).
- **Lote S6 publicado (28/11/2026, branch `claude/site-ds-s6-react`):** a pesquisa de moda em React com `EscolhaOrdenada` e `EscalaDeNotas`; o teste no navegador responde a mesma participação nas duas versões e exige os mesmos corpos de `status`, `verificar`, `parcial` e `enviar`, o mesmo rascunho e as mesmas telas de 409 e 410. Trade-offs: no celular, "Home" fica dentro do botão Menu do `CabecalhoDoSite` (o DS sempre mostra o menu); a busca de bairro usa `Dialog` + `Command`, porque o `CommandDialog` do DS avisa no console e não aceita o filtro sem acento.
- **Lote S5b e limpeza (28/11/2026, branch `claude/site-ds-s5b-limpeza`):** autorizar galeria em React com `RecorteDeFoto` (o mesmo fluxo `ver`/`ia`/`decidir` com o token, mesmo corpo conferido em teste); a galeria segue oculta. Saem do repositório a pesquisa em HTML (`pesquisa/moda-curitiba/index.html`, `src/pesquisa-moda.ts`/`.css`), conferida no ar, e a página de HTML da galeria; com isso o build de HTML da raiz (Vite, `tsconfig`, dependências) também sai e o `npm run build` passa a copiar `public/` com `scripts/copiar-public.mjs`. Voltar atrás pede restaurar os arquivos do histórico do git (cópias em `apps/site/tests/referencia/`). Trade-off: a galeria em React foi publicada e o HTML apagado no mesmo pull request (antes, em dois), conferida pelo teste contra a página de antes.
- **Pendente da dona do produto:** escolher qual das três páginas de apresentação do EI fica (`/experience-intelligence/`, `-2/`, `-3/`); nenhuma foi apagada.

## D-054 · 27/11/2026 · Lançamento, Configurações e Comunicados da área restrita em React publicadas (lotes A2 a A4 da D-051); Reuniões espera o DS

- **Origem:** publicação delegada pela dona do produto (27/11/2026), com a mesma régua da Início (D-052): mesmos dados, comportamento e textos das páginas de HTML; só componentes do DS; testes, capturas e autocrítica.
- **Decisão:**
  - `rotas.json`: `lancamento`, `configuracoes` e `comunicados` em `"publicada"`; as páginas de HTML continuam no repositório até a limpeza (A9);
  - as janelas de escrever e-mail (Lançamento e Comunicados) e de ver o comunicado enviado passam a ser o `SidePanel` do DS (painel lateral com cabeçalho, corpo e barra de ação), porque o `Dialog` do DS ainda diz "Close" em inglês para leitores de tela; as confirmações são o `AlertDialog` do DS, com a palavra APAGAR nas exclusões definitivas;
  - Configurações em cards separados (Dados pessoais, E-mail de acesso, Senha, Gestão de dados, Log), cada um com o botão no canto inferior direito depois do divisor; campos com largura de leitura (até 36rem);
  - "Apagar tudo" usa o botão de contorno neutro com a lixeira (o DS ainda não tem o botão de exclusão em contorno); o vermelho fica na confirmação;
  - **Reuniões não foi feita**: o `Calendar` do DS é um seletor de datas (dia selecionado em vermelho cheio, dias de 32 px, sem marcação de eventos), não uma agenda. Fica como FALTA NO DS (`AgendaDoMes`) e a página continua a de HTML.
- **Voltar atrás:** trocar `"publicada"` por `"previa"` no `rotas.json` da página.

## D-055 · 27/11/2026 · Reuniões e Contato da área restrita em React publicadas, janelas no Dialog do DS e limpeza das páginas de HTML (lotes A5, A6 e A9 da D-051)

- **Origem:** o DS Dani Moscatelli publicou (`d2aeb40`) as peças que faltavam (`AgendaDoMes`, `CampoDeBusca`, `Button exclusao-contorno`, `EstadoVazio`/`EstadoFinal`, `CaixaDeEntrada`, `Conversa`, `CampoDeEmails`, `CampoDeHorario`, `TabelaAdaptavel`, `CampoCopiavel`, `Campo`, `ChipFiltravel`, `BotaoDeEnvio`), o `Dialog` com "Fechar", alvos de 44 px no toque e os tokens de tamanho de texto. Publicação delegada pela dona do produto.
- **Decisão:**
  - área restrita sincronizada com o DS `d2aeb40` (`apps/area-restrita` e `public/design-system/theme.css`); o app Experience Intelligence continua fora;
  - Reuniões (`AgendaDoMes` + lista) e Contato (`CaixaDeEntrada` + leitura com `Conversa`, responder, reunião em `Dialog`, novo e-mail com `CampoDeEmails`) em `"publicada"`;
  - as janelas de escrever e-mail (Lançamento, Comunicados), ver o comunicado enviado, reunião e novo e-mail voltam a ser janelas centrais (`Dialog`), como nas páginas de HTML; o painel lateral fica para o menu do celular e as notificações;
  - busca com `CampoDeBusca`, estados vazios com `EstadoVazio`, "Apagar tudo" e exclusões com `Button exclusao-contorno`, textos com os tokens `text-body`, `text-body-sm`, `text-label`;
  - páginas apagadas de `public/admin/` (A9): Início, Lançamento, Configurações, Comunicados, Contato e Reuniões; do `admin.js` saem as funções que só elas usavam; do `admin.css`, as regras sem uso. Parceiros e Pesquisas continuam de HTML.
- **O que mudou em relação à página de HTML (forma, não conteúdo):** a busca de endereço da reunião presencial (sugestões do OpenStreetMap) ficou de fora: o DS não tem campo de endereço com sugestões (FALTA NO DS, `ADMIN_REACT.md` §7.2); o endereço é digitado. O calendário da data da reunião abre embaixo do campo, dentro da janela (o `Popover` do DS não se posiciona dentro do `Dialog`).
- **Voltar atrás:** trocar `"publicada"` por `"previa"` no `rotas.json` e restaurar a página de HTML do histórico do git (commit anterior a este lote).

## D-056 · 28/11/2026 · Parceiros e Pesquisas da área restrita em React publicadas; fim das páginas de HTML de `/admin/` (lotes A7, A8 e A9 da D-051)

- **Origem:** últimos dois lotes do plano da área restrita em React (`docs/engineering/ADMIN_REACT.md` §8.1), com as peças do DS `d2aeb40`. Publicação delegada pela dona do produto (27/11/2026).
- **Decisão:**
  - Parceiros (Dashboard, desafio com IA, filtros, autorização da galeria com agendamento, tabela e candidatura com galeria, e-mails e LGPD) e Pesquisas (lista, painel com link, QR Code, exportar relatório em PDF e Excel, Resultado, Inteligência e Dados) em `"publicada"`, com as mesmas consultas, funções, regras e textos das páginas de HTML (lista de conferência em `ADMIN_REACT.md` §8.2);
  - limpeza A9: saem `public/admin/parceiros/`, `public/admin/pesquisas/`, `public/admin/admin.css`, `public/admin/admin.js`, `public/admin/form-parceiros.js` (o formulário virou `apps/area-restrita/src/dados/form-parceiros.json`) e a cópia `public/design-system/theme.css` (e a linha dela em `design-system/arquivos.txt`). Fica `public/admin/avatar-dani.webp` (foto padrão do perfil);
  - Resultados e Inteligência das Pesquisas viram "modelos" (`dados/pesquisas-resultados.ts`, `dados/pesquisas-inteligencia.ts`) que a tela desenha e a exportação usa; antes, o Excel lia o texto da tela.
- **O que mudou em relação à página de HTML (forma, não conteúdo):**
  - gráficos feitos à mão trocados pelos do DS: `GraficoDeRosca`, `BarrasOrdenadas` (percentual e quantidade escritos no fim), `BarrasAgrupadas` (1º lugar e "entre os 3"), `Pirulito` com máximo 10 e a nota geral como referência (nota de 1 a 10 por aspecto), `BarrasEmpilhadas100` (fácil, médio e difícil), `GraficoDeHalteres` e `DescobertaVisual`; "Ver números" com `TabelaDeDados`;
  - "Quem chegou até onde" em `BarrasOrdenadas` com "% da etapa anterior" no nome: o `Funil` do DS falha no axe (§7.3);
  - números do Dashboard que eram percentuais ("67% de especialistas em…") aparecem como "6 de 9" no `CardIndicador` (que só mostra números) e o percentual vai na linha de apoio;
  - no Dashboard, com desafio, os perfis continuam em cards, ordenados por aderência, com a aderência em `ChipDeEstado` (antes, uma linha do tempo com o percentual no círculo);
  - filtros ativos aparecem como `ChipFiltravel` (um toque tira o filtro); candidatura nova marcada com "Nova" em texto (antes, só um ponto rosa);
  - horário do envio agendado em passos de 15 minutos (`CampoDeHorario`), com a data no `Calendar` aberto embaixo do campo, dentro da janela;
  - o painel lateral "Ver mais" do perfil não foi refeito: na página de HTML ele não abria por nenhum caminho (código sem uso).
- **DS `0685afb` no mesmo lote (28/11/2026):** a área restrita e o site em React sincronizados com o DS `0685afb` (o app Experience Intelligence fica fora). Com ele, o Contato recupera o que a D-055 tinha deixado de fora: sugestões de endereço da reunião presencial (`CampoDeEndereco` com `buscaNoPhoton`, a mesma busca da página de HTML: Photon/komoot, 5 resultados, perto de Curitiba, só Brasil), anexos por arrastar e soltar (`UploadDropzone` acessível), data da reunião no `Popover` (o `Button` do DS passou a repassar a ref) e as datas embaixo das etapas no `Stepper` (`detalhe`), no lugar da linha separada.
- **Pesquisas: etiqueta "No ar" e ícone da lista (dona do produto, 28/11/2026, branch `claude/pesquisas-card`, não publicada):** decisão dela, nas palavras dela: "A tag no ar está fora de padrão. Onde 'no ar' aparecer ele tem que vir no formato de tag com a bolinha piscando". O `ChipDeEstado` ganhou `aoVivo` no DS (branch `claude/etiqueta-no-ar` dos dois DS); a cópia do componente em `apps/area-restrita` e `apps/site` foi atualizada com o arquivo dessa branch (a próxima sincronização traz o mesmo arquivo). Na lista: "No ar" (verde, com a bolinha piscando) ou "Fora do ar" (neutro, sem bolinha) saem da descrição e vão para a coluna do fim, antes do "N novas" (situação primeiro, depois a contagem, como na Início: estado e depois a data); a descrição fica "criada em 22/11/2026". O ícone fica sempre colorido na base rosa clara (a linha é clicável; regra dela: cinza na base cinza = desabilitado; colorido na base cinza = informativo; colorido na base rosa = clicável). No painel da pesquisa, o "No ar" também ganha a bolinha. O card da lista corta o hover nos cantos arredondados (`overflow-hidden`; antes, o cinza do hover da primeira linha passava dos cantos do card), e o foco do teclado do link da linha passou a ser por dentro (`ring-inset`), para o corte não esconder o contorno.
- **Pesquisas: "Online" e "Offline" (dona do produto, 29/11/2026, mesma branch, não publicada):** nas palavras dela: "Se a tag 'no ar' tem a bolinha verde acesa piscando no 'fora do ar' tem que ter a bolinha cinza apagada. E troque fora do ar para 'offline' e no ar para 'online'". No DS, o `aoVivo` virou `ponto="aceso" | "apagado"` (mesma API nos dois DS). Nas etiquetas da lista e do painel: "Online" (`tom="sucesso" ponto="aceso"`, bolinha verde piscando) e "Offline" (`tom="neutro" ponto="apagado"`, bolinha cinza parada). Só as etiquetas mudaram: botões ("Tirar do ar", "Colocar no ar"), avisos, a janela de confirmação, o texto "Situação" do Excel e "Galeria no ar no site" continuam como estavam, à espera da decisão dela.
- **Vocabulário padronizado (dona do produto, 29/11/2026, mesma branch, não publicada):** "Padronize tudo onde requer alterações". Todo texto que diz se algo está ligado ou não usa "Online"/"Offline": botões "Colocar online" e "Deixar offline"; janela "Colocar a pesquisa online?" / "Deixar a pesquisa offline?"; avisos "Pesquisa online" / "Pesquisa offline" e "Não é possível apagar uma pesquisa online. Primeiro toque em “Deixar offline”."; dica do botão Apagar; descrição da página Pesquisas; log "Colocou a pesquisa online" / "Deixou a pesquisa offline"; "Situação" do Excel "Online, recebendo respostas" / "Offline"; indicador de Parceiros "Galeria online no site". O log fica gravado no banco (`admin_log.acao`): o código passa a gravar os textos novos, e os dois textos antigos aparecem com os novos em Configurações (`textoDoLog`, só na exibição; nada foi mudado no banco). Ficaram como estão: comentários de código, migrações e o exemplo do Lançamento ("Ex.: O novo site do estúdio está no ar!", texto que a dona do produto escreve).
- **Voltar atrás:** trocar `"publicada"` por `"previa"` no `rotas.json` e restaurar do histórico do git as páginas de HTML, `admin.css`, `admin.js`, `form-parceiros.js` e `public/design-system/theme.css` (commit anterior a este lote).

## D-064 · 28/11/2026 · Páginas originais do site voltam com a estrutura de antes; só as cores e os cards seguem o DS (site)

- **Origem:** correção pedida pela dona do produto em 28/11/2026: "A home de dani moscatelli, projeto piloto, rede parceiros e às paginas intelligence experience 1, 2 e 3 não eram pra mudar a nível estrutural. Era só pra identificar o que não estava no DS e levar pra lá ou componentizar." Depois ela incluiu a pesquisa de moda e a página de autorizar a galeria, e definiu: "Única coisa que não precisa voltar é configuração de cor, card (com borda / sem borda / sombra), mas todo o resto volta."
- **Decisão:**
  - a página inicial (`/`), o Projeto Piloto, a Rede de Parceiros com o cadastro de parceiro, a pesquisa de moda (`/pesquisa/moda-curitiba/`) e a página de autorizar a galeria voltam às páginas originais em HTML, como eram antes da troca para React (PRs #258 a #269): estrutura, seções, componentes, tipografia, botões em pílula, ícones, espaçamentos, comportamento, animações e o jeito de abrir os formulários;
  - só duas coisas seguem o DS atual: as **cores** (tokens de cor do DS Dani Moscatelli, lidos do `theme.css` sincronizado, sem copiar valores à mão) e os **cards** (só com borda, sem sombra parada);
  - as versões em React dessas páginas ficam no repositório só como prévia (`/site/previa/...`, sem indexação), no `apps/site/src/rotas.json`;
  - as três apresentações do EI (`/experience-intelligence/`, `-2/`, `-3/`) não mudaram e continuam como estão;
  - o trabalho para essas páginas passa a ser: **identificar o que não está no DS e componentizar no DS, sem mudar as páginas**. A lista, página por página, vai para a dona do produto decidir o que entra no DS.
- **Como as cores chegam:** o `vite.config.ts` da raiz lê `apps/site/src/styles/theme.css` (cópia sincronizada do DS, nunca editada no site) e entrega às páginas só as variáveis de cor do tema claro (`import 'virtual:cores-ds.css'`). Fontes, raios, sombras e tamanhos do DS ficam de fora, para não mudar o resto. Cada cor escrita à mão vira o token do mesmo papel (o vermelho antigo `#D44D4D` vira `--primary`, o cinza de texto `#627288` vira `--muted-foreground`, erros viram `--error`/`--error-text`/`--error-muted`, fundo da página `--background`) ou o token mais próximo; transparências com `color-mix`. Exceção: o verde do WhatsApp (exceção do próprio DS).
- **Ordem:** a pesquisa de moda primeiro, num pull request próprio (prioridade da dona do produto); depois as outras páginas.
- **Trade-offs:** volta o build de HTML da raiz (Vite 8 e Tailwind 4.3, além dos dois apps em React); as páginas originais não usam componentes do DS (só as cores), até a dona do produto decidir o que vai para o DS; o React feito para elas fica parado como prévia.
- **Voltar atrás:** trocar `"previa"` por `"publicada"` no `rotas.json` (o build volta a pôr a versão em React no endereço).
- **Exceção de cor das marcas (dona do produto, 28/11/2026):** os ícones de compartilhar e de redes mantêm as cores oficiais das marcas (WhatsApp `#25D366`, Facebook `#1877F2`, LinkedIn `#0A66C2`/`#0077B5`, Instagram `#E1306C`), como a exceção do WhatsApp que o DS já tem.
- **Campos:** o contorno dos campos usa `--input`, a cor de campo do DS; os cards usam `--border`.
- **Ordem de publicação (dona do produto):** uma página por pull request, conferida no ar: pesquisa (feito), início, Projeto Piloto, Rede de Parceiros com o cadastro, autorizar galeria.
- **Início (28/11/2026, branch `claude/site-inicio-original`):** a página inicial voltou (arquivos do `155ab15`), com as cores do DS e a regra dos cards. As classes do Tailwind de cor (`slate`, `red`, `rose`, `white`, `black`) apontam para os tokens do DS no `@theme` do `menu.css`; as cores em classes, estilos em linha e atributos de SVG viraram tokens. As peças compartilhadas (`src/compartilhado/*`: cabeçalho, gaveta de contato, rodapé) voltam junto e servem às próximas páginas.
- **Projeto Piloto (28/11/2026, branch `claude/site-piloto-original`):** voltou (arquivos do `155ab15`), com as cores do DS, os campos com `--input` e os cards sem sombra parada.
- **Rede de Parceiros e cadastro (28/11/2026, branch `claude/site-rede-original`):** voltaram (arquivos do `155ab15`), com o cadastro abrindo de novo na janela grande sobre a página. As cores são as do DS, os campos usam `--input` e os cards ficam sem sombra parada. No cadastro, o aviso "Recuperamos o seu preenchimento" passou ao tom info (orientação, pela regra de estados do DS) e as variáveis próprias com nome de token do DS ganharam o prefixo `--pg-`.
- **Autorizar galeria (28/11/2026, branch `claude/site-galeria-original`):** voltou (página do `ba7d829`), com as cores do DS lidas de `assets/cores-do-ds.css` (gerado no build), os campos com `--input` e os cards sem sombra parada. Com ela, todas as páginas da correção voltaram.
- **404 e links sem código válido (dona do produto, 28/11/2026):** a 404 passa a ser um card branco a uma distância padrão abaixo do cabeçalho do site (`PaginaDeErro moldura="card"` do DS `4bbaaca`, com o token `--espaco-abaixo-do-cabecalho`). Quando um link de e-mail chega sem código válido (descadastro, autorizar galeria e qualquer página que dependa de um código), a página mostra o mesmo conteúdo da 404, sem formulário e sem botão desligado; não existe mais a caixa "Este link não é válido".
- **Toque no celular (28/11/2026):** o topo fixo do início, do Projeto Piloto e da Rede de Parceiros volta a ter o recorte para o toque (`clip-path`) além da máscara que desenha os cantos. Sem ele, o topo cobria os botões da página no celular e no tablet, um defeito que já existia nas páginas originais desde o #174. A correção não muda nada na aparência.
- **Descadastro (React, 28/11/2026):** a dona do produto decidiu manter a versão em React, com o conteúdo centralizado como no original (logo, título, texto e o botão em pílula, na largura do texto); o alerta continua com o texto alinhado à esquerda. Pendente: link inválido ou sem código (descadastro, autorizar galeria e qualquer página de link de e-mail) mostrará o conteúdo da página 404 (decisão da dona do produto), com a variante em card da `PaginaDeErro` que o DS está ganhando.
- **Pesquisa sem o aviso flutuante (dona do produto, 28/11/2026):** o aviso "Preencha os campos em vermelho para prosseguir · Ver" saiu, porque cobria os campos no celular. Com erro, a tela vai até o primeiro campo errado, o foco fica nele e os leitores de tela ouvem quantos campos corrigir; cada campo mantém a sua mensagem.
- **Caixa de consentimento da pesquisa (dona do produto, 28/11/2026):** a opção "Sim, quero receber os avisos." segue o modelo aprovado. Fica com a borda neutra sem marcar, a marca quadrada, o título semibold, o texto em grafite 600 e o link da política em `--primary-text`, e ganha uma quebra de linha antes de "Posso revogar…". O DS recebe a `CaixaDeConsentimento` equivalente.

## D-065 · 29/11/2026 · Peças do DS nas páginas originais: redes sociais, pílulas de destaque, depoimentos, card do LinkedIn e botão do WhatsApp (site)

- **Origem:** a dona do produto aprovou em 28/11/2026 levar ao DS e trazer de volta ao site, vindos do DS, o `LinkDeRedeSocial`, a `PilulaDeDestaque` (ícones da Lucide: círculo com check, mãos dadas e grupo, no lugar da estrela, da estrela vazada e do emoji 👥), o `CardDeDepoimento` (padrão de depoimento da página inicial), o `CardDeRedeSocial` ("Veja todas as 35 recomendações na íntegra") e o `BotaoWhatsApp` ("atualize nos DSs e no site o componente vindo do DS"). Também pediu que toda atualização publicada do DS chegue ao site e à área restrita.
- **Decisão:**
  - as páginas originais (D-064) continuam com a mesma estrutura; só essas peças trocam de desenho, no mesmo lugar, com os mesmos textos e links;
  - uma fonte só do desenho: as páginas usam as classes `.ds-…` do bloco "@ds-css-puro" do `theme.css` do DS, que o `vite.config.ts` da raiz entrega (`virtual:pecas-ds.css`, junto com os tokens que o bloco usa, presos às peças); nada do desenho é copiado à mão;
  - o botão do WhatsApp das páginas do build da raiz deixa de vir do `public/whatsapp.js` e passa a ser o HTML do `BotaoWhatsApp` (inserido no build; o teste confere que é igual ao `htmlDoBotaoWhatsApp` do DS); o rodapé de cada página leva o espaço do DS para o botão não cobrir o fim da página (na página inicial ele cobria o link "Dani Moscatelli - Design System");
  - o site e a área restrita passam à versão `7942645` do DS (secundário e contorno num botão só, sem fundo; desabilitado mais claro; carregando na cor do botão, a 80%, com o giro);
  - nas páginas originais, os botões que já mostravam "enviando" (gaveta de contato, Projeto Piloto e pesquisa) ficam a 80% (o carregando do DS); na área restrita, os botões de login e de Configurações usam o `carregando` do `Button`.
- **Trade-offs:** no celular, as três pílulas de destaque ficam uma por linha (o tamanho do DS não cabe duas lado a lado em 390 px; antes o site as encolhia para 11 px); o card do LinkedIn ganha o desenho do DS (selo numa base cinza, divisor e o botão embaixo, à direita); os depoimentos perdem o itálico e mostram a pessoa embaixo, como o padrão do DS. O reset do Tailwind v3 das seções vindas da IE-3 (`/inicio/ie3-secoes.css`) passava por cima das peças; uma regra no `em-breve.css` devolve essas propriedades ao valor do DS (`revert-layer`), sem valor próprio.
- **Fica de fora:** as apresentações do EI (`public/experience-intelligence*`) continuam com o `whatsapp.js` (não passam pelo build da raiz); os botões de compartilhar da pesquisa ("Indique a pesquisa") são outra peça (compartilhar), não o `LinkDeRedeSocial`; o app DM | Experience Intelligence não foi sincronizado (fora do escopo agora).

## D-066 · 29/11/2026 · Tipos de etiqueta do DS no site e na área restrita (DS 0990415)

- **Origem:** pedido da dona do produto (29/11/2026): "atualize o site de Dani Moscatelli e área administrativa com os componentes que entraram por último no design System caso esses componentes ainda não estejam nessas plataformas". Regra de sempre: as páginas no ar não mudam de estrutura; só trocam as peças que o DS agora define (mesmo lugar, ordem, textos e links); cores e bordas seguem o DS.
- **Decisão:**
  - site e área restrita passam à versão `0990415` do DS (tipos de etiqueta: `EtiquetaComMarcador`, `EtiquetaDeSecao`, `EtiquetaDeTema`, `ChipDeEstado` sempre com ícone e `tom="novo"` preenchido, tokens `--etiqueta-secao-fundo` e `--etiqueta-secao-borda`); o app EI não muda;
  - páginas originais: a etiqueta do topo de cada página (e "Mais recente" sobre a foto do artigo) vira a etiqueta com marcador (ponto parado, sem piscar); as etiquetas acima dos títulos das seções viram a etiqueta de seção (sem ponto); as frentes do Projeto Piloto, as áreas da galeria e os temas da introdução do cadastro viram a etiqueta de tema; tudo com as classes `.ds-etiqueta-…` do bloco "@ds-css-puro" (o HTML igual ao das funções `htmlDaEtiqueta…` do DS), e o CSS das páginas fica só com o lugar (margens);
  - "Em breve" da página inicial: etiqueta com marcador no computador (abertura da página) e etiqueta de seção no celular, onde ela já aparecia no tom claro da marca, dentro da folha (no celular a abertura é "Meaningful Experiences");
  - fundo escuro: o `virtual:pecas-ds.css` passa a levar também os valores do tema escuro dos tokens que as peças usam, presos às peças dentro de uma área com a classe `dark` (a seção "Escopo de atuação" do Projeto Piloto); nada muda fora dessas peças;
  - React (prévia do site e área restrita): `Selo`/`SeloSecao` (obsoletos no DS) trocados pelos tipos novos; o `CabecalhoDeSecao` do site usa a etiqueta de seção (antes usava a do topo); cada `ChipDeEstado` ganha o tom e o ícone da tabela do DS; temas em `Badge variant="outline"` viram `EtiquetaDeTema`; contadores continuam no `Badge`.
  - "Notificar lançamento" (página inicial, 29/11/2026, DS `f8779e5`): o campo de e-mail feito à mão vira o `CampoComBotao` do DS ("Opção B" da dona do produto: a cápsula branca, o campo e o botão suave do DS por dentro), em HTML puro com as classes `.ds-campo-com-botao…`/`.ds-botao-suave`; o script só troca `data-estado` (ocioso, enviando, sucesso, erro), com os mesmos textos, ids, evento de medição e os 4 s do "Obrigado! Até breve!"; a prévia em React usa o componente `CampoComBotao`.
- **Trade-offs:** as etiquetas de seção do Projeto Piloto, da Rede de Parceiros e do cadastro perdem o ponto e ficam em caixa alta com o espaçamento do DS; "Programa Projeto Piloto" do convite (antes branca com ponto) fica no tom claro da marca; as etiquetas de tema deixam de ser pílulas (retângulo de 8 px) e as do Projeto Piloto perdem a cor no hover (o tipo não é clicável); "Lida, sem resposta" fica em amarelo (aviso), e não mais no tom da marca.
- **Trade-offs do campo:** o erro aparece em vermelho com ícone embaixo da cápsula (antes em cinza), e a cápsula ganha a borda de erro; durante o envio o campo fica só de leitura (antes desabilitado); a prévia em React perde a sugestão de domínio do e-mail (o `CampoComBotao` não tem; a página original continua com a sugestão do site).
- **Fica de fora (para a dona do produto decidir):** "Etapa 01/02/03" (Projeto Piloto), o selo "Projeto Piloto" do card "E depois do projeto-piloto?" e "Para sua empresa"/"Para o Studio" não se encaixam em nenhum tipo; os cartões flutuantes do topo da Rede de Parceiros e os estados da animação "Match de parceiros" são ilustração; a senioridade selecionada na cena da prévia continua em `Badge`.

## D-067 · 30/11/2026 · Resultado das pesquisas no Card de resultado do DS ("Modelo A") (DS 1cb34cc)

- **Origem:** decisão da dona do produto (30/11/2026), entre três formas para o "Resumo" de cada pergunta (A: card de indicador; B: card de descoberta; C: frase simples): "Modelo A, inclusive essa arquitetura de informação desse card como um todo, não só do card de resumo pode ser adotado no DS, e depois atualizado na tela de inteligência de Dani Moscatelli".
- **Decisão:**
  - o DS ganha `CardDeResultado` e `ResumoDeResultado` (`ui/card-de-resultado.tsx`, mesma API nos dois DS, documentados em Gráficos, logo depois do card de descoberta); site e área restrita passam à versão `1cb34cc` do DS (só entra o arquivo novo); o app EI não muda;
  - a aba Resultado (e os cards de perfil da aba Dados, que usam a mesma grade) passa a usar o `CardDeResultado`: rótulo "Pergunta N" (ou "Perfil"), a pergunta, "N responderam" com o resto da linha de antes, o resumo em destaque (`ResumoDeResultado`: o que o número mede, o número e a resposta), o gráfico de antes, as notas, o que escreveram em "outro" e "Ver números"; no celular, gráfico e números continuam recolhidos atrás do botão do card, e o resumo fica à vista;
  - os números do resumo são os mesmos da frase de antes, calculados em `dados/pesquisas-resultados.ts` (novo campo `resumo`); a frase (`leitura`) continua no relatório em Excel; quando não há número para destacar ("Ninguém marcou um lugar de compra ainda."), a frase vira a primeira nota;
  - na pergunta das notas, o número da nota geral sai de cima do gráfico (já está no resumo); nas barras em ordem natural, a resposta do resumo fica em destaque, como nas ordenadas (o mesmo sinal para a mesma informação);
  - a aba Inteligência não muda: os achados já são o card de descoberta (`DescobertaVisual`), que é outro padrão (conclusão como título).
- **Trade-offs:** o resumo ocupa mais altura que o aviso de antes; o ícone do resumo é colorido na base cinza clara, como no modelo, pela regra dos três estados da dona do produto (28/11/2026: colorido na base cinza = informativo; colorido na base colorida = clicável; cinza na base cinza = desabilitado); "7 respostas" passa a "7 responderam", como no modelo.

## D-068 · 30/11/2026 · Últimas peças do DS no site e na área restrita: tooltips, validação, menu da conta, ícone com base, benefícios, ação nos cards (DS 24ce727)

- **Origem:** pedido da dona do produto (30/11/2026): "pode publicar todas as últimas alterações em ambos os DSs e também alterar nos projetos onde eles aparecem". Decisões do DS que chegam: padrão único de tooltips (29 e 30/11), botão cinza com motivo e mensagem abaixo com o botão ativo (30/11), menu da conta (28/11), ícone com base em três estados (28/11), benefícios dos dois lados (prévia aprovada em 28/11), ação nos cards e botão de ações (28/11), card de publicação (28/11), descrição da lista em 2 linhas (28/11), contador do sino (29/11) e as peças do FindLook (PR #24).
- **Decisão:**
  - site e área restrita passam ao DS `24ce727` (pasta `ui` inteira e estilos); o `react-day-picker` vai para a 9.14 e o `date-fns` sai das dependências diretas dos dois apps, como no DS; o app EI não muda;
  - o `virtual:pecas-ds.css` das páginas originais junta os quatro blocos "@ds-css-puro" (inclui a dica `[data-ds-dica]`, a ação nos cards, a navegação de landing page e os benefícios) e sai também como `assets/pecas-do-ds.css` para a página de autorizar a galeria;
  - tooltips: nenhum `title` do navegador nas telas; botões só de ícone ganham a dica do DS (React: `Dica`; páginas originais: `data-ds-dica`, à esquerda quando o botão fica no canto direito); nos botões que abrem um painel ou um menu, a dica não abre no toque (como o `BotaoDeAcoes` do DS), para não ficar na tela depois de fechar; ícones Aprovar/Reprovar da animação da Rede de Parceiros (decorativos) perdem o `title`; cargos dos depoimentos sem `title`, quebrando a linha (aprovado);
  - botão bloqueado por um motivo resolvido em outro lugar vira `BotaoComMotivo` ("Para apagar, primeiro deixe a pesquisa offline."; "Marque na lista quem vai receber o comunicado."); o Exibir da galeria já tinha o motivo escrito na tela, que agora é a descrição do campo;
  - validação: a confirmação "Para confirmar, digite APAGAR" deixa de desabilitar o botão; ele fica ativo e, sem a palavra, a mensagem do DS aparece embaixo do campo e o foco vai para ele;
  - ícone com base: linha clicável = clicável (base colorida clara) em qualquer estado (o estado vem escrito na etiqueta); linha que só informa = informativo (base cinza);
  - Projeto Piloto: "Para sua empresa" e "Para o Studio" no `BeneficiosDosDoisLados` (página original pelas classes `.ds-beneficios-lados`; prévia pelo componente), com os mesmos textos;
  - cards: na Galeria de Profissionais, "Enviar aos não convidados" à vista e as outras três ações no botão "Ações" (`BotaoDeAcoes`); no card da galeria da ficha, `AcoesDoCard`; nos cards de artigo da página inicial, o tempo de leitura à esquerda e "Ler artigo" à direita (regra da ação nos cards).
- **Fica de fora (com motivo):** aba "Saiba mais" e curva das páginas originais (as classes da navegação de landing page não dão o mesmo resultado: hover cinza, toque de 44 px, seta do Lucide, sem a folha que sobe no celular); mensagens de erro dos formulários das páginas originais (o DS ainda não tem a `MensagemDeErro` em CSS puro); dica do "Mostrar senha" e do botão de gráfico no celular (ficam dentro de componentes do DS, a mudança é no DS); `public/whatsapp.js` das apresentações do EI (páginas fora do build, sem o CSS das peças).
- **Trade-offs:** a Galeria troca quatro botões por dois (as ações menos usadas ficam a um toque a mais); no celular, a dica de um botão só de ícone aparece ao tocar e some ao tocar fora (comportamento do DS).

## D-069 · 30/11/2026 · Aviso "Tem um projeto?" no modelo dos balões do DS, à esquerda do botão do WhatsApp (DS f883b66)

- **Origem:** decisão da dona do produto (30/11/2026): "Pode atualizar para o modelo do tooltip do DS e fazer ele abrir do lado esquerdo pra não ficar acima dos ícones de redes sociais." Na página inicial (1280 × 900), o aviso ficava acima do botão do WhatsApp e cobria "Página da Empresa" e "Instagram" até ser fechado.
- **Decisão:**
  - o aviso vira peça do DS, nos dois DS: `AvisoDoWhatsApp` e `htmlDoAvisoDoWhatsApp` em `botao-whatsapp.tsx`, classes `.ds-aviso-whatsapp` no bloco "@ds-css-puro" (DS Dani Moscatelli `21bf4f4`, branch `claude/whatsapp-aviso`);
  - desenho dos balões do DS (branco, borda fina `--border-strong`, cantos de 12 px, `--shadow-md`, seta com borda), a partir de 640 px, à esquerda do botão, centralizado nele, a 12 px, até 320 px;
  - **celular (revisão da dona do produto, 30/11/2026, depois das capturas):** "No desktop aprovado a mudança, no mobile deixar como está hj com 390px". Até 639 px, o aviso continua exatamente como está no ar (da margem de 20 px até 12 px antes do botão, cantos de 16 px, ícone de 32 px, textos de 13 e 12 px, seta de 14 px); conferido pixel a pixel contra o site no ar a 360, 390 e 430 px. Única diferença de comportamento: com "menos movimento", o balanço para (no ar ele continuava, por uma regra do CSS antigo que passava por cima);
  - conteúdo, X, memória da sessão (`cta-contato-fechado`) e "menos movimento" como antes; o nome do link passa a começar pelo texto visível (regra 2.5.3 da WCAG); o X tem 44 px de toque e, pelo teclado, o foco vai para o botão do WhatsApp ao fechar;
  - página original: o aviso sai do cabeçalho (não é mais movido por script) e entra no build pelo marcador `<!-- @aviso-whatsapp -->`; o CSS próprio (`menu.css`) sai; prévia em React: `AvisoDoWhatsApp` no lugar do `AvisoProjeto` (que fica no DS só como nome antigo);
  - junto (pedido do coordenador, decisão da dona do produto de 30/11): `lista-de-pilares.tsx` da branch `claude/pilares-excecao` do DS (`0f3b6e0`), com a base rosada original dos ícones dos passos ("Compartilhe o seu desafio / Receba uma análise especializada / Gere valor para ambos").
- **Trade-offs:** dois desenhos do mesmo aviso (balão do DS a partir de 640 px, o de sempre no celular), por decisão da dona do produto; os 13 px e os 10 px do celular não são tokens (valores do site, mantidos de propósito); entre 640 e 1023 px (tablet) o aviso passa a ser o balão; na prévia em React da página inicial, que ainda não está no ar, o hero é mais alto e os links das redes ficam na mesma altura do botão a 1280 × 900, então o aviso ainda encosta neles na primeira tela (a página no ar, a original, ficou livre).

## D-070 · 30/11/2026 · Aviso "Tem um projeto?" só depois da resposta sobre cookies

- **Origem:** conferência do site no ar depois da D-069: na primeira visita, a faixa de cookies cobria metade do aviso (a 1280 px). Pergunta à dona do produto ("Quer que o aviso só apareça depois que a pessoa responder sobre os cookies?"), resposta: "Sim" (30/11/2026).
- **Decisão:** enquanto a pessoa não responde à faixa de cookies, o aviso fica escondido; ao tocar em Aceitar ou Recusar, ele aparece com a animação de entrada de sempre. Com a resposta já guardada no navegador, o aviso aparece direto, como antes. Fechado no X, continua sem voltar na sessão. `public/analytics.js` avisa a página (evento `dm-cookies-respondido`); `src/compartilhado/menu.ts` espera por ele.
- **Trade-offs:** quem nunca responde à faixa não vê o aviso (o botão do WhatsApp continua à vista); sem armazenamento no navegador, a faixa aparece a cada visita e o aviso, depois de cada resposta.
## D-087 · 30/11/2026 · Abas: pílula só dentro de cards, sublinhadas no fundo da página (DS `claude/regra-abas` 2bf4d07; antes numerada D-073 e depois D-084, números que já estavam em uso)

- **Origem:** regra da dona do produto (30/11/2026, card "Mudança na regra do uso das abas"): "Esse modelo de aba só deve ser usado dentro de cards. Quando se trata de colocar abas fora de cards, direto no background, você vai usar as abas sublinhadas. Essa regra deve estar nos DS. Efetuar troca em todos os lugares onde o uso está errado."
- **Decisão:**
  - os dois DS ganham a variante `TabsList estilo="sublinhado"` do componente Tabs (sem linha de base de ponta a ponta; só a aba escolhida sublinhada, em `--primary-text` e seminegrito) e a seção Abas passa a ensinar a regra (quando usar cada estilo, página de exemplo, faça e não faça, e a diferença para o Controle segmentado, que é campo e não aba);
  - na área restrita, as abas que ficavam em pílula direto no fundo passam a sublinhadas: Pesquisas (Resultado · Inteligência · Dados), Inteligência da pesquisa (Achados · Oportunidades), Dados da pesquisa (Respostas · Relatos · Interessados), Parceiros (Dashboard · Parceiros), Contato (Recebidos · Enviados) e Lançamento (Novas · Notificadas);
  - continuam em pílula as abas dentro de cards: Análise da rede (Parceiros) e a troca "Para sua empresa / Para o Studio" do Projeto Piloto no celular (dentro do card branco);
  - um desenho só de abas sublinhadas no DS, igual ao das abas do novo cabeçalho da página (AbasDaPagina): linha divisória sutil na largura toda, aba escolhida em `--primary-text` e seminegrito, indicador de 2 px na cor da marca que desliza até ela;
  - cópia do DS: só `tabs.tsx` de `apps/site` e `apps/area-restrita` e o `design-system/CATALOGO.md` (o app EI não usa Tabs e não muda).
- **Trade-offs:** na pesquisa, as abas de segundo nível (Achados · Oportunidades; Respostas · Relatos · Interessados) ficam com o mesmo desenho das de primeiro nível, separadas só pela posição; no celular, abas que não cabem quebram de linha (Interessados desce).
- **Revisão (01/12/2026):** correção da dona do produto: "no mobile a pílula só faz sentido se for até 2 itens; se forem mais itens, é melhor transformar em accordion". O DS ganha o `AbasOuAcordeao` (branch `claude/abas-acordeao` do DS, `6affc67`): pílula dentro do card; no celular (abaixo de 640 px, o corte de celular do DS), com 3 itens ou mais, vira a sanfona do DS, com o item escolhido aberto. A Análise da rede (Parceiros) passa a usá-lo; a troca "Para sua empresa / Para o Studio" do Projeto Piloto tem 2 itens e continua em pílula. Filtros (como "Comparar por" no FindLook) não são abas e não mudam.
- **Status:** publicado em 01/12/2026, com o sim da dona do produto aos dois cards (a regra das abas e o cabeçalho da página), que saem juntos. DS Dani Moscatelli no `main` `bbdd801`.
- **Publicação junto com o cabeçalho da página:** `apps/area-restrita` e `apps/site` recebem do DS `bbdd801` o `painel-cabecalho.tsx` novo (trilha sempre visível, no máximo 3 níveis com o "…", 60 px até os botões, "Mais ações" que vira três pontinhos e, sem espaço, a trilha que encolhe de 3 para 2 e 1 nível antes do desenho do celular), o `breadcrumb.tsx` (Trilha), o `mais-acoes.tsx` (novo) e o `slider.tsx` (nome na alça); `tabs.tsx` e `abas-ou-acordeao.tsx` já estavam iguais aos do DS. Como a trilha aparece sempre, as telas da área restrita passam a informar a trilha (regra do DS: a área e a tela; `naTrilhaDaArea` em `apps/area-restrita/src/casca/base.tsx`): "Área restrita › tela"; a pesquisa aberta mostra "Área restrita › Pesquisas › nome da pesquisa" no lugar do link "← Pesquisas" feito à mão (que continua nos estados de erro e de carregando); o Início mostra só ele mesmo. Em Contato, o "Novo e-mail" passa a ação principal do cabeçalho (no celular, na barra do pé da tela, como manda o DS). A pesquisa aberta continua com as ações na forma antiga (Exportar relatório com PDF e Excel, Apagar pesquisa): no celular, elas aparecem uma por linha acima do título; passar para "Mais ações" é uma mudança à parte.

## D-086 · 01/12/2026 · Alertas: o texto na cor do tom, o título em negrito e o botão do alerta cheio no tom (inclui o erro no formulário em vermelho; DS `claude/alerta-cor-do-tom` b1fb77b; mensagem em título + descrição no 0108522)

- **Origem:** resposta da dona do produto (01/12/2026) ao primeiro passo (abaixo): "Se a mensagem de feedback vem do componente de alerta, então temos que mudar o componente de alerta para que a cor do texto desse componente seja de acordo com a cor do componente. Para vermelho, o texto tem que ser vermelho; para verde, texto verde e assim por diante. Se o texto não é negrito, não podemos ter caixas com negrito e caixas sem negrito."
- **Decisão:** no DS, o Alert e o AlertaComAcao escrevem título e descrição na cor de texto do tom (erro --error-text, aviso --warning-text, informação --info-text, sucesso --success-text; o neutro continua com --foreground e --muted-foreground), sempre em peso regular (o título era negrito; agora todos os alertas têm o mesmo peso, com ou sem título, e o título só é um pouco maior). No site: os dois arquivos copiados em `apps/site` e `apps/area-restrita`; nas páginas originais, o erro geral do Projeto Piloto e o da pesquisa passam a peso regular, e o aviso de rascunho do cadastro da Rede de Parceiros (fundo informativo) passa ao texto --info-text.
- **Primeiro passo (01/12/2026, DS `claude/borda-campos` 8ded665; numerado como D-078 e depois D-085 nas branches, junto aqui no D-086 porque os dois números já estão em uso no `main`):**
  - **Origem:** pedido da dona do produto (01/12/2026), com a captura do aviso de erro da gaveta de contato: "Veja se esse tipo de notificação de campo obrigatório está padronizado no Design System, porque se não me engano o texto deveria ser vermelho, e aqui aparece em preto. Atualize no DS e em todos os produtos."
  - **Decisão:** no DS, a mensagem do campo (MensagemDeErro) já era `--error-text`, mas o Alert de erro escrevia a mensagem principal em `--foreground`. Agora o Alert de erro (variant error ou destructive, tom "erro") e o AlertaComAcao de erro escrevem a mensagem principal (o título ou, sem ele, a descrição) em `--error-text`; o ResumoDeErros acompanha. O DS ganhou a seção "Erro no formulário" (Feedback › Alertas), com regra e faça/não faça. No site: os dois arquivos copiados em `apps/site` e `apps/area-restrita`; os alertas de erro das telas em React passam ao ícone de erro do DS (X no círculo; antes, o "!" do aviso); na área restrita, a `Mensagem` usa o `tom` do Alert. Nas páginas originais, o erro geral e os erros dos campos do Projeto Piloto passam de `--primary-hover` a `--error-text` (com o fundo `--error-muted` no erro geral); gaveta de contato, cadastro da Rede de Parceiros, pesquisa e autorização da galeria já usavam `--error-text`.
  - **Trade-offs:** só o erro ganha o texto colorido; aviso, informação e sucesso continuam com a mensagem principal em `--foreground`. Contraste medido no navegador: 5,6:1 (claro) e 6,0:1 (escuro) no fundo do alerta de erro; 5,3:1 no `--error-muted`.
- **Revisão (01/12/2026, com a imagem anotada da dona do produto):**
  - "Aumentar a bold dos títulos, para diferenciar bem da descrição": no Alert e no AlertaComAcao dos dois DS, o título volta ao negrito (o peso dos títulos do DS) e a descrição fica em peso regular; as palavras em `<strong>` também em negrito ("Aumentar bold no título e nas palavras em negrito para destacar bem"). O alerta de uma frase só (sem título) fica em peso regular, na cor do tom: correção da dona do produto no mesmo dia, "seguindo as últimas definições, apenas o título é negrito. E esse card não tem título e descrição nesse cenário".
  - "Faça o botão preenchido no mesmo tom do fundo do ícone de alerta": o `BotaoDoAlerta` deixa de ser de contorno e fica cheio, com o mesmo fundo da base do ícone; o texto é a cor de texto do tom com 30% de `--foreground` (só a cor de texto do tom ficava entre 3,7:1 e 4,7:1 nesse fundo). Contraste do texto do botão, medido no navegador (DS Dani Moscatelli, claro · escuro): informação 6,3 · 5,2; sucesso 6,4 · 6,4; aviso 6,4 · 5,2; erro 6,7 · 6,1; com o mouse em cima, 5,9 ou mais no claro e 4,7 ou mais no escuro.
  - FindLook, login: "A cor do fundo do ícone parece da paleta do Dani Moscatelli enquanto a cor do card parece a paleta da FindLook". Os tokens já eram os da FindLook; a base do ícone misturava a cor do tom com o card em oklab, e nessa mistura o rosa-cereja puxa para o vermelho. A base (e o botão) passam a misturar em sRGB, como a tinta do card: no login, de rgb(255, 221, 223) para rgb(254, 209, 225).
  - No site: cópia do `alert.tsx` e do `alerta-com-acao.tsx` do DS em `apps/site` e `apps/area-restrita`; na gaveta de contato das páginas originais, a mensagem do alerta em `--error-text` e peso regular (frase única, como no DS), o X no círculo e a base em sRGB; os erros gerais do Projeto Piloto e da pesquisa (caixas de uma frase só) em peso regular. Na prévia em React, a falha da gaveta passa a ser descrição (`AlertDescription`), não título.
- **Correção (01/12/2026), mensagem em título + descrição:** sobre o erro do login do FindLook, a dona do produto: "Era pra ser algo como: 'Sem conexão com o servidor' - seria título em negrito. 'Confira sua internet e tente novamente' - seria a descrição. Isso deve servir de padrão para outras coisas."
  - **Decisão:** toda mensagem de alerta tem um título curto, em negrito, com o que aconteceu, e uma descrição em peso regular com o que a pessoa pode fazer. Nos dois DS (`0108522` Dani Moscatelli, `77ead6c` FindLook): nova seção "Mensagem: título e descrição" em Feedback › Alertas; "só título" (nada a fazer) e "só descrição" (nota de apoio) viram exceções documentadas, sem mudar a API; o título sem descrição fica centralizado na altura do ícone; o `EtapaDoCadastro` ganha `tituloDoErro`.
  - **No site:** a gaveta de contato ("Não foi possível enviar" + "Preencha os campos obrigatórios (*) e confira o e-mail e o telefone."; na falha, "Não foi possível enviar sua mensagem" + "Verifique sua conexão e tente novamente."), o cadastro do Projeto Piloto, o erro do envio da pesquisa, o login e as mensagens da área restrita, a galeria (autorização) e o rascunho recuperado da Rede de Parceiros. Nas páginas originais, o alerta é o mesmo desenho do Alert do DS em `src/compartilhado/alerta.css` (classes `ds-alerta`), usado pela gaveta, pelo Projeto Piloto e pela pesquisa; a área restrita separa a primeira frase do resto quando a mensagem não traz título (`lib/mensagem-do-alerta.ts`).
  - **Trade-offs:** mensagens que eram só uma instrução ganharam um título com o que aconteceu (por exemplo, "Informe o e-mail e a senha." passa a "Não foi possível entrar" + "Informe o e-mail e a senha."); mensagens que vêm do servidor com uma frase só aparecem só com o título. O alerta das páginas originais é uma cópia em CSS do Alert do DS (como já era o da gaveta); levar o Alert ao bloco de CSS puro do DS fica como passo seguinte.
- **Trade-offs:** contraste medido no fundo de cada alerta, todos ≥ 4,5:1, exceto informação no tema escuro do DS Dani Moscatelli (4,4:1, também com o título em negrito, que nesse tamanho ainda pede 4,5:1); a cor não foi trocada sem decisão da dona do produto. O site não usa o tema escuro nos alertas. O texto do botão do alerta é um tom mais fundo que o do resto do alerta (a mesma cor, com 30% de `--foreground`), para passar de 4,5:1 no fundo cheio.

## D-085 · 01/12/2026 · Carrossel de depoimentos do DS na página inicial (revisão do D-080; DS `claude/depoimento-vidro`)

- **Origem:** revisão da dona do produto (01/12/2026): "O card no dark mode está ok, mas a barra de navegação precisa de um espaçamento adequado para não cortar a sombra do card no hover. Isso precisa ser feito no componente e levado para o site. A navegação de depoimentos do site está diferente da que vejo no DS. Padronize tudo."
- **Decisão:** o carrossel de depoimentos e a navegação dele viram componente do DS, igual nos dois DS: `CarrosselDeDepoimentos` (React) e as classes `.ds-carrossel-depoimentos` no bloco "@ds-css-puro" (HTML puro, ligado por `ligarCarrosselDeDepoimentos()`). O respiro do hover é do componente, nos dois temas: 16 px em cima para a subida de 6 px (a trilha começa 16 px antes e se apaga ali), 96 px embaixo para a sombra, com as setas a 48 px dos cards, e dos lados a trilha avança sobre o respiro da seção e se apaga em degradê, para a sombra nunca terminar numa linha. A navegação do DS é a única: duas setas redondas de contorno (40 px com mouse, 44 px no toque, com a dica do DS), cinza quando não há para onde ir. A página inicial original e a prévia em React usam exatamente esse componente; sai o `pt-4 pb-20` local.
- **Diferenças do site que saem (fica a versão do DS):** página original: seta ‹ de contorno de 36 px, seta › vermelha cheia, 21 pontos no computador e "N de 21" abaixo de 1024 px, e volta ao começo depois do último card (agora a seta fica desabilitada nas pontas); prévia em React: o carrossel Embla com o contador "N de 21" entre as setas de 44 px; largura dos cards 85%/50%/31,5% com 24 px entre eles (agora 88%/metade/um terço, com 16 px no celular e 24 px a partir de 640 px).
- **Números:** D-084 e SITE-24 já estão na branch `claude/timeline-opaca`, então esta decisão é a D-085 e o item é o SITE-25.
- **Trade-offs:** sem pontos nem contador, a posição na lista aparece só pelas setas desabilitadas nas pontas e pelo card seguinte aparecendo na borda no celular; no fim da lista a seta não volta ao começo. Nas bordas laterais, o card que está passando também se apaga um pouco durante a rolagem.

## D-084 · 01/12/2026 · Timeline com círculos sem transparência (DS `claude/principios-ds` 1aa46e8)

- **Origem:** correção da dona do produto (01/12/2026): "os círculos da timeline não podem ter transparência, senão dá para ver a linha por baixo do círculo. Se precisar, corrija o componente Timeline e atualize em todos os DS e projetos que o usam."
- **Decisão:** no DS, o marcador das etapas que ainda não chegaram (e o da linha parada) usa a cor do card sobre o fundo da página (no escuro, o --card é translúcido); as etapas feitas e a atual seguem em --primary, opaca. No site: cópia do `timeline.tsx` do DS em `apps/site` (usado na prévia do Projeto Piloto) e em `apps/area-restrita` (usado na tela de inteligência das pesquisas). A cópia traz também, do DS, o nível do título das etapas (opcional) e a descrição que aceita blocos.
- **Revisão (mesmo dia):** "Quando entra na tela, se a timeline já aparece, o primeiro card também já tem que estar lá, senão fica estranho." Ao entrar na página, os passos que já estão à vista aparecem junto com a linha; os seguintes continuam aparecendo com a rolagem.

## D-083 · 01/12/2026 · Borda de 2 px só nos campos (correção do D-077; DS `claude/borda-so-campos`)

- **Origem:** correção da dona do produto (01/12/2026), com o D-077 já no ar: "A regra era só para campos e não para cards, menus ou outros elementos visuais."
- **Revisão (mesmo dia):** a dona do produto comparou as duas versões de cada peça e mandou as capturas das que prevalecem: "Estou te anexando os prints das versões corretas que prevalecem. PS: o componente da gaveta de contato não existe mais; no formulário de contato ele foi trocado por uma lista aberta com radio buttons e outra lista com checkboxes."
- **Decisão:** a borda #E9E9EC de 2 px fica nos campos de formulário: campo de texto, área de texto, seleção, data, código, senha, busca, caixa de marcar e opção (radio), que estavam no pedido original ("Inputs, selects, radios, checkbox, campos no geral"). Pelas capturas da revisão, também continuam com ela, como estão no ar: as caixas da escala de notas (DS e pesquisa do site), o seletor de quantidade (DS FindLook) e o botão de busca do painel. Voltam ao contorno de antes: a escolha ordenada (caixas e marcador), a cápsula do campo com botão (página inicial: o campo "Notificar lançamento" no computador) e as caixas de opções de formulário (o grupo "Tipo" do exemplo de formulário). As caixas "Meu negócio é..." e "Melhor dia da semana" da gaveta de contato ficaram com o contorno de antes, mas a gaveta está sendo trocada pelas listas abertas de opções (radio) e caixas de marcar, que já seguem a regra dos campos (branch `claude/modal-b-publicar`). Números: D-081 e SITE-21 já estão em outra branch, então esta decisão é a D-083 e o item é o SITE-23.
- **Trade-offs:** a regra fica por peça, pelas capturas da dona do produto, e não só por "é campo ou não": as caixas de nota e o seletor de quantidade se comportam como campos de escolha e ficam com a borda dos campos; a escolha ordenada, a cápsula e as caixas de opções de formulário voltam ao próprio contorno.

## D-080 · 01/12/2026 · Card de depoimento com a animação do card com luz (revisão do D-075; DS `claude/depoimento-luz`)

- **Origem:** pedido da dona do produto (01/12/2026), no card reaberto "Alteração no componente de depoimentos": "Não gostei da animação de borda. Deixe a animação igual à dos cards da seção 'escopo de atuação' da página Projeto Piloto, só que na versão light mode." Revisão no mesmo dia: "Não quero que seja adicionada uma borda no card durante o hover, e o carrossel estar tão próximo do componente de paginação está fazendo a sombra ficar cortada na parte de baixo."
- **Decisão:** sai o brilho do Shine Border na borda (D-075). O CardDeDepoimento do DS passa a usar as peças do card com luz (D-071): no hover com mouse, a luz suave na cor da marca segue o cursor (no claro, `--primary` a 8%) e o card sobe 6 px com a sombra `--shadow-xl`, como o card do "Escopo de atuação", mas sem contorno aceso: a borda não muda no hover (nova opção do card com luz no DS, `useLuzDoCursor(…, { contorno: false })` / classe `.ds-com-luz--sem-contorno`; os cards do Projeto Piloto continuam com o contorno). No site: cópia do `card-de-depoimento.tsx` e do `theme.css` do DS em `apps/site`; na página inicial original, os 21 cards ganham `ds-com-luz` e a camada da luz, e o `em-breve.ts` liga o movimento com o `ligarLuzDoCursor()` do DS; a trilha e o carrossel da prévia ganham 16 px em cima e 80 px embaixo, antes dos controles, para a subida e a sombra do hover não serem cortadas (regra documentada no DS, no card de depoimento).
- **Mantido:** mesma altura dos cards, cargo em até duas linhas com reticências e sem dica, aspas em cinza. Com "menos movimento", o card não sobe e a luz fica parada.
- **Trade-offs:** no tema claro a luz é sutil (8%), como no card com luz do DS; sem o contorno, o destaque vem da subida e da sombra; o espaço entre os cards e os controles do carrossel cresce (de 40 px para 80 px).

## D-079 · 01/12/2026 · Aviso "Tem um projeto?" em todas as páginas com o botão do WhatsApp (revisão do D-069)

- **Origem:** relato da dona do produto (01/12/2026), no card reaberto "Aviso 'Tem um projeto?' no modelo de balão do DS": "O tooltip só está aparecendo na home." Revisão no mesmo dia: "Ao rolar, o tooltip desaparece, e se tiver algum botão ao lado do botão do WhatsApp, o tooltip também desaparece para não concorrer com esse botão."
- **Causa:** o aviso foi feito só para a página inicial (D-069): o marcador `<!-- @aviso-whatsapp -->` existia só no `index.html`, um teste garantia que as outras páginas não o tinham, e na prévia em React o `AvisoDoWhatsApp` estava só nos flutuantes do `Inicio.tsx`.
- **Decisão:** o aviso acompanha o botão do WhatsApp em todas as páginas em que ele aparece. Páginas originais: Projeto Piloto e Seja Parceiro ganham o marcador (o script do `menu.ts` já era o mesmo em todas: aparece depois da resposta aos cookies e, fechado, não volta na sessão). O cadastro da Rede de Parceiros esconde o botão do WhatsApp, então fica sem o aviso. React: o aviso passa para o `PecasDoSite`, junto do botão (página inicial, Projeto Piloto, Seja Parceiro, privacidade e 404), e também espera a resposta aos cookies, como nas páginas originais. Enquanto a página rola, o aviso some (esmaece com os tokens de movimento do DS) e volta 600 ms depois que a rolagem para, em todas as páginas, no celular e no computador; com "menos movimento", some e volta na hora. Enquanto qualquer outro botão flutuante está ao lado do WhatsApp (o botão da página, "Cadastrar empresa" ou "Quero ser parceiro", e o voltar ao topo), o aviso fica escondido, para não disputar com ele, e volta quando o botão sai. Continuam: só depois da resposta aos cookies, e fechado não volta na sessão. No celular, a faixa com desfoque do pé da tela também aparece com o aviso.
- **Trade-offs:** no celular, o botão "Cadastrar empresa"/"Quero ser parceiro" das páginas originais do Projeto Piloto e do Seja Parceiro fica sempre na tela, então ali o aviso não aparece no celular (aparece no computador, no topo da página), como pedido: o aviso não disputa com outro botão. Quem rola sem parar não vê o aviso até parar; ele volta sozinho.


## D-078 · 30/11/2026 · Gaveta de contato do site: a da prévia, com o tipo de negócio em lista de opções simples e os dias em caixas de marcar (opção B, aprovada em 01/12/2026)

- **Origem:** a dona do produto avalia trocar a gaveta da página original pela da prévia em React (opção B do levantamento) e pediu: "O componente tipo de negócio muda para algo semelhante ao print em anexo: radio button do lado esquerdo, título do item alinhado ao radio button, item sem borda, lista simples. O título do campo também muda. Quanto aos dias da semana, pode ser checkbox como estava no vídeo que você me mandou."
- **Decisão:**
  - os dois DS ganham a `OpcaoDeRadio` (ui/radio-group.tsx), dentro do `RadioGroup`: rádio à esquerda, título em seminegrito na linha do rádio, descrição embaixo em cinza, sem borda e sem cartão, 44 px por linha, estados de mouse em cima, foco, erro e desabilitada; seção "Lista de opções" na documentação;
  - na prévia (`GavetaDeContato`), "Meu negócio é..." vira "Qual é o seu tipo de negócio?", com a lista de opções (mesmos textos de antes); o asterisco segue o padrão do DS, depois do rótulo (no print, vinha antes); "Outro" abre o campo de texto alinhado ao título das opções;
  - os dias continuam em caixas de marcar (Checkbox do DS), agora em cinco colunas iguais (nenhum dia sozinho na linha de baixo no celular) e com o contorno de erro; os rótulos do tipo de negócio e dos dias ficam vermelhos com erro, como os dos outros campos.
- **Revisão (01/12/2026):** a dona do produto pediu: "Remova os dois pontos da opção 'Outro'. Somente quando a pessoa selecionar outro, abre o campo abaixo pra ela digitar. A informação 'Pode escolher mais de um' deve mudar para 'Selecione uma ou mais opções conforme sua disponibilidade' e deve virar uma descrição do campo, ficando abaixo de 'Melhor dia da semana para falar'." A opção passa a "Outro"; o campo "Descreva o seu tipo de negócio" (Campo do DS) só aparece com "Outro" escolhido, com a entrada suave do DS, recebe o foco, é obrigatório só nesse caso e some com outra opção (o texto digitado fica guardado se a pessoa voltar). Os dias passam a "Melhor dia da semana para falar", com a descrição "Selecione uma ou mais opções conforme sua disponibilidade." logo abaixo do rótulo (ligada ao grupo para leitores de tela) e o erro embaixo das opções.
- **Aprovação (01/12/2026):** a dona do produto aprovou a opção B do card "Revisar campos da Modal de Contato": "trocar a modal de contato do site pela modal da prévia do site novo, que já está montada só com peças do DS".
- **Como chega às páginas originais:** as páginas originais em HTML (início, Projeto Piloto, Rede de Parceiros e o cadastro de parceiro) não carregam React: o build da raiz (vite.config.ts) só tem os plugins das partes compartilhadas, das cores do DS (`virtual:cores-ds.css`) e das peças do DS em CSS puro (`virtual:pecas-ds.css`); o site em React (`apps/site`) monta páginas inteiras, em `/site/`. Por isso a gaveta continua em HTML puro (`src/compartilhado/partes.ts`), redesenhada com as peças do DS da prévia: as faixas do SidePanel (`.ds-painel-lateral__…`) e a EtiquetaComMarcador (`.ds-etiqueta-marcador`, a mesma saída do `htmlDaEtiquetaComMarcador`) vêm do CSS puro do DS; Campo, CampoDeEmail, GradeDeCampos, OpcaoDeRadio, Select, Textarea, Checkbox, MensagemDeErro, Alert, BotaoDeEnvio, EstadoFinal e o botão de contorno ficam em `src/compartilhado/menu.css` (classes `.contato-…`, só com os tokens do DS, medidas conferidas no navegador contra a prévia), como já era com os campos das páginas originais (D-077); o comportamento fica em `src/compartilhado/menu.ts`. O envio não muda: a mesma tabela (`contatos`), os mesmos nomes de campo e a mesma linha gravada (conferida no navegador contra a gaveta de antes, com as mesmas respostas), os mesmos eventos de medição (`contato_aberto`, `contato_enviado`), as mesmas mensagens e o mesmo rascunho no navegador.
- **Trade-offs:** o desenho dos campos fica repetido em CSS puro, fora do DS (o DS ainda não tem os campos em CSS puro); quando tiver, a gaveta passa a usar as classes de lá. O Select da prévia (lista do DS) vira a seleção nativa do navegador com o mesmo gatilho, que no celular abre a lista do sistema; no celular a seleção fica com 16 px (14 px na prévia) para o iPhone não aproximar a tela. Os 8 px a mais que a prévia deixa depois do e-mail e do assunto (sobra do espaçamento do DS com um campo escondido) não foram copiados: todos os campos ficam a 24 px um do outro. O texto de cada opção é o rótulo (na prévia, a linha não é um `<label>` inteiro, para o clique do campo escondido do formulário não voltar ao rádio sem fim; aqui o rádio é o nativo).

## D-081 · 01/12/2026 · Menu da conta e balões do DS no site: o modelo novo dos tooltips (DS `claude/tooltips-todos` aa87015)

- **Publicação (09/12/2026):** com o "sim" da dona do produto, publicado junto dos dois DS (DS Dani Moscatelli `a4275e6`) e da FindLook; o site passa a ter a cópia completa do DS publicado, e o `design-system/versao.txt` é atualizado.
- **Revisão (01/12/2026, DS `df6ad94`):** regra da dona do produto: "A seta tem que estar alinhada ao centro do avatar, ou ao centro do elemento que ela aponta; isso é uma regra do DS." A seta do menu da conta aponta para o centro do avatar, e não para o centro do botão inteiro (avatar e seta para baixo, mais o nome no computador). Medido a 390 e 1280 px: 0 px de diferença.

- **Origem:** card da dona do produto "Problema na atualização dos tooltips" (01/12/2026): "parece que a atualização dos tooltips não foi refletida em todos os produtos". A captura dela é o menu do avatar da área administrativa da FindLook no ar: nome e e-mail, divisória, Meu perfil, divisória, Sair.
- **Causa:** o modelo novo (pedido dela de 30/11/2026: tooltip com seta, cabeçalho cinza claro e a lista de links sem divisórias, o "Mais ações" no botão de três pontinhos, o ícone sobre vidro e o cartão informacional que acompanha o mapa) foi feito nos dois DS no branch `claude/findlook-correcoes` e ainda aguarda o "sim" do card "FindLook com as últimas peças do DS". Nada disso está no `main` dos DS nem dos produtos; o site e a área restrita usam o `MenuDaConta` antigo (a área restrita mostra o mesmo menu com divisória).
- **Decisão:** levar ao site as mesmas peças, para publicar junto: `MenuDaConta` (tipo 6 dos tooltips), `BotaoDeAcoes` ("Mais ações" e `contexto`), `TooltipInformacional` (âncora calculada, `limite`, `acompanhar`, `manterAbertoEm`), `Dica` (comentário dos seis tipos) e `IconeComBase` (tom `vidro`) em `apps/site` e `apps/area-restrita`. Na área restrita, o menu do avatar (Configurações e Sair) já segue o modelo novo sem mudar a tela.
- **Trade-offs:** como na D-077, a cópia do DS no site não é uma sincronização completa (só os arquivos desta mudança, que no DS só tiveram mudanças de comentário depois da última cópia), por isso o `design-system/versao.txt` não muda. Publicar o site sem os DS deixaria o site à frente do DS publicado: os três vão juntos.

## D-077 · 01/12/2026 · Borda dos campos: cinza suave #E9E9EC com 2 px, sobre o campo branco (DS `claude/borda-campos` 2c206bc)

- **Origem:** decisão da dona do produto (01/12/2026): "Inputs, selects, radios, checkbox, campos no geral, devem ter a borda na cor #E9E9EC." Depois de ver as opções, ela escolheu a B2: borda #E9E9EC com 2 px e o campo branco, sem fundo cinza. "Todos os campos existentes nos DSs e projetos devem ser atualizados."
- **Decisão:** a mudança nasce no DS, como token: `--input-borda` (#E9E9EC no tema claro; grafite 700 no escuro, o mesmo degrau suave) e `--input-borda-largura` (2 px). Todos os campos do DS passam a usá-los (campo de texto, área de texto, seleção, data, telefone, e-mail, busca, campo com botão, código, opção e caixa de marcar); o `--input` continua no botão de contorno, chip, alternador e interruptor. No erro, a borda de 2 px em `--error` (saiu a linha interna que dobrava a borda); o foco não muda. No site: cópia dos arquivos do DS que mudaram em `apps/site` e `apps/area-restrita`, e as páginas originais com os mesmos tokens (que chegam pelo `virtual:cores-ds.css`): gaveta de contato (campos e caixas com o fundo branco do campo), formulário do Projeto Piloto, cadastro da Rede de Parceiros, autorização da galeria e pesquisa de moda (campos, opções, caixas de marcar, notas e seleção; os chips da pesquisa continuam com o `--input`).
- **Trade-offs:** o contraste da borda (1,21:1 no branco) fica abaixo dos 3:1 do WCAG 1.4.11, por escolha de desenho; o rótulo visível, o anel de foco e o erro com mensagem continuam fortes. A cópia do DS no site não é uma sincronização completa (só os arquivos desta mudança), por isso o `design-system/versao.txt` não muda.

## D-075 · 01/12/2026 · Card de depoimento: borda animada, aspas em cinza, mesma altura e cargo em até duas linhas (DS `claude/depoimento` 40e3eb2)

- **Origem:** pedido da dona do produto (30/11/2026), com capturas da página inicial: "Era para o card de depoimento ter uma borda animada no hover e o ícone 'aspas' do canto inferior esquerdo ser cinza. E tem que ter uma regra: os cards sempre têm a mesma altura, que é definida a partir do comentário maior, desta forma não fica um card menor e outro maior. E o cargo da pessoa é sempre no máximo uma linha, aplicando reticências se ultrapassar." Depois, ela confirmou: "É canto superior esquerdo" (as aspas ficam onde estão, só mudam para cinza). Correção (01/12/2026): "Vamos deixar o cargo da pessoa em 2 linhas com reticências aplicado, porém não tem necessidade de mostrar um tooltip com o cargo completo."
- **Decisão (no DS, nos dois design systems, e no site):**
  - hover com mouse e foco pelo teclado dentro do card: a borda fica mais forte e o feixe do Shine Border do DS corre por ela (2 px, uma volta a cada 6 s); no toque, nada; com "menos movimento", a borda fica parada na cor da marca;
  - aspas em `--muted-foreground`, no canto superior esquerdo;
  - mesma altura: o card troca `height: 100%` por `min-height: 100%` (com `height: 100%`, o card que é item direto da trilha da página inicial não esticava); todos os cards da trilha têm a altura do maior depoimento;
  - cargo em até duas linhas, com reticências no fim da segunda, sem dica e sem foco no cargo; o texto inteiro continua no HTML (leitores de tela). O cargo reserva sempre as duas linhas e a pessoa reserva o nome em duas linhas, para os divisores ficarem alinhados. A primeira versão (uma linha, com dica e o script `ligarCargoDoDepoimento`) saiu do DS e do site.
- **Trade-offs:** como a página inicial é um carrossel com 21 depoimentos, a altura de todos é a do maior deles, então os depoimentos curtos ficam com espaço livre entre o texto e o divisor (é a regra pedida). Um cargo de uma linha deixa uma linha livre embaixo (é o que mantém os divisores alinhados). Os nomes nunca são cortados.

## D-074 · 30/11/2026 · Gaveta de contato sem a linha acima do botão: a barra de ação espelha o degradê do cabeçalho (faixas do painel lateral do DS)

- **Origem:** pedido da dona do produto (30/11/2026): "Hoje a modal de contato tem uma linha acima do botão, eu quero que você remova essa linha e aplique o mesmo efeito degradê que tem no header. Depois de efetuar essa melhoria precisa atualizar o componente no DS que eu acredito que seja o Side Panel [...] os ajustes que pedi valem para ambos, se ambos ficarem no DS."
- **Decisão:**
  - os dois DS ganham o bloco em CSS puro `@ds-css-puro:painel-lateral` (`.ds-painel-lateral__topo`, `__corpo`, `__acoes`, cor `--painel-lateral-faixa`): cabeçalho numa faixa clara que se dissolve no conteúdo e barra de ação espelhada, do transparente à cor cheia, com o formulário rolando por baixo do degradê; o `SidePanel` aplica essas classes (sai a linha abaixo do cabeçalho e a linha acima da barra de ação) e o exemplo "Drawer Panel" (Sheet) de Overlays usa as mesmas faixas;
  - na página original, a gaveta de contato (`src/compartilhado/partes.ts`) usa as três classes do DS; o `virtual:pecas-ds.css` passa a juntar sete blocos; a linha acima de "Ambiente seguro" fica (separa a nota da ação, como o `SidePanelFooter` do DS);
  - para o axe ficar em zero na gaveta: o contêiner passa de `<aside>` para `<div>` (o `<aside>` não aceita `role="dialog"`) e o texto da etiqueta "Contato & Parcerias" passa para `--primary-text` (5,1:1 no rosa claro; antes 3,9:1).
- **Trade-offs:** o degradê do cabeçalho passa a ter 32 px fixos (antes, os últimos 28% da altura), para ficar igual ao de baixo. A mudança no `SidePanel` chega a todos os painéis do DS: notificações e menu da área restrita no celular, prévias em React e, pela sincronização diária, o app Experience Intelligence (cabeçalho com a faixa e 20 px a mais embaixo). A gaveta de cadastro do Projeto Piloto continua com a linha acima do botão (fora do pedido). SidePanel e Sheet se sobrepõem em parte: proposta para a dona do produto decidir, sem mudança agora.
- **Revisão (30/11/2026):** a dona do produto aprovou os ajustes e pediu: "Tire a linha abaixo do botão também e deixe 'Ícone + Ambiente Seguro' centralizado e remova o 'Dani Moscatelli Studio' ou o 'FindLook', a depender de onde a modal está. Padronize no DS." A nota embaixo do botão vira o padrão do `SidePanelFooter` nos dois DS (classe `.ds-painel-lateral__rodape`): só o cadeado + "Ambiente seguro.", centralizada, na mesma faixa da barra de ação, sem linha entre as duas e sem nome de marca. Aplicado na gaveta da página original e na prévia em React (`GavetaDeContato`). A gaveta de cadastro do Projeto Piloto não tem essa nota (não usa o rodapé do DS) e continua com a linha acima do botão.

## D-072 · 30/11/2026 · Passos "Como funciona a parceria" com a ListaDePilares do DS: círculo só com contorno que acende quando a luz passa

- **Origem:** decisões da dona do produto (30/11/2026): "no site ainda é diferente e eu quero que o modelo siga o do site que tem animação" (o componente `ListaDePilares` do DS passa a seguir os passos do Projeto Piloto, com a luz) e "Eu queria que o ícone ficasse dentro de um círculo que só tem contorno... aí quando a animação passa o círculo fica com fundo rosa, depois volta a ficar só o contorno". A `ListaDePilares` é exceção à regra do ícone com base (decisão do mesmo dia).
- **Decisão:**
  - o DS refaz a `ListaDePilares` com as medidas tiradas do site no ar (390, 768, 1024 e 1280 px) e guarda o desenho nas classes `.ds-pilares` (bloco `@ds-css-puro:lista-de-pilares`, só no DS Dani Moscatelli);
  - a página original do Projeto Piloto troca o `ol.pz-passos` pelas classes do DS (mesmos textos, ordem, ícones e quebras de linha); o `src/projeto-piloto.css` fica só com o espaço acima do bloco; o `virtual:pecas-ds.css` passa a juntar cinco blocos "@ds-css-puro";
  - a prévia em React recebe o componente e o bloco do DS (só esses dois arquivos, sem a sincronização inteira) e os títulos com as mesmas quebras de linha da página original;
  - animação: luz de 2,8 s e a 2ª ligação 1,1 s depois, como antes; o passo 1 acende quando a luz sai dele, o 2 e o 3 quando a luz chega; com "menos movimento", nada se move e os círculos ficam só com o contorno.
- **Trade-offs:** a frase dos passos passa a quebrar a linha sem deixar uma palavra sozinha (`text-wrap: pretty`, do DS), o que muda uma quebra no celular ("o Studio." em vez de "Studio."). A prévia da Rede de Parceiros e a da pesquisa também usam a `ListaDePilares` e ganham o mesmo desenho; a página original da Rede de Parceiros (`rx-pilares`) não muda neste corte.
- **Revisão (30/11/2026):** a dona do produto pediu: "Quero que a animação do círculo do ícone seja igual à animação do círculo menor, ou seja, ele acende por fora ao invés de ficar preenchido." O círculo do ícone deixa de se preencher com o rosa: quando a luz passa, ele pulsa por fora com o mesmo halo do nó (mesma animação e mesma cor, 12 px em volta do círculo de 64 px) e depois apaga; o miolo e o contorno não mudam. Mesmo ritmo de antes; "menos movimento" continua sem animação. Trade-off: o halo some aos poucos até o fim da volta, como o do nó, então fica visível por mais tempo que o fundo rosa de antes.

## D-071 · 30/11/2026 · Card com luz (opção A) no DS e no Projeto Piloto

- **Origem:** nos cards do "Escopo de atuação" do Projeto Piloto, a luz que segue o mouse usava `--primary-muted`, um rosa muito claro que, na seção escura, parecia branco e apagava o texto. A dona do produto viu três propostas e escolheu a A, "Luz vermelha suave": "Opção A.. torne padrão no DS esse modelo de card tanto para dark quanto light mode em ambos os DS... e atualize a página no site de Dani Moscatelli" (30/11/2026).
- **Decisão:**
  - DS (os dois, branch `claude/card-com-luz`: Dani Moscatelli `b8fe21f`, FindLook `25e1ea1`): o card de frente vira o card com luz (`CardDeFrente`, `GradeDeFrentes`), com a luz sozinha para qualquer card (`LuzDoCursor`, `useLuzDoCursor`) e o script para HTML puro (`ligarLuzDoCursor`); desenho só nas classes do bloco `@ds-css-puro:card-com-luz` do `theme.css` (`.ds-card-frente`, `.ds-com-luz`, `.ds-luz-cursor`, `.ds-grade-frentes`);
  - luz: `--primary` a 22% no escuro (valor do modelo A) e a 8% no claro; contorno no hover `--primary-text` a 35% (no escuro do DM, rgba(232,128,128,.35), o valor do modelo); só com mouse (nada no toque); com "menos movimento", a luz fica parada e o card não sobe;
  - no escuro, o subtítulo e o texto corrido do card ficam um pouco mais claros que o padrão do tema (mistura dos tokens), porque a luz de 22% sobre as manchas vermelhas da seção derrubava o texto corrido para 3,8:1; agora o pior ponto medido nos 6 cards é 5,3:1;
  - página original: os 6 cards usam as classes do DS (mesmos textos, ordem, ícones e etiquetas); o CSS próprio dos cards e o script da luz saem; a luz é ligada por `ligarLuzDoCursor` (importado de `apps/site/src/components/ui/`); `vite.config.ts` leva o bloco novo em `virtual:pecas-ds.css`.
- **Trade-offs:**
  - a luz que dava a volta na borda (Shine Border) saiu dos cards: o modelo A troca essa borda pelo contorno que acende de leve;
  - no celular, a grade do DS põe um card embaixo do outro (regra do DS de 27/11/2026, sem rolagem lateral), no lugar do carrossel da página;
  - os números 01 a 06 e a barra do topo continuam sem aparecer, como hoje (no DS são opcionais).

## Decisões pendentes

- **P-006 · 21/10/2026 · Cruzar o cadastro com o formulário de contato do site.** Pedido da dona do produto: se o e-mail já enviou contato pelo site, mostrar se a pessoa já relatou o desafio e o que ficou registrado. Proposta do Claude:
  - cruzar pelo e-mail confirmado, no servidor;
  - a pessoa vê só o que ela enviou e escolhe o que aproveitar (dados pessoais, empresa, mensagem como ponto de partida do desafio);
  - a master vê o histórico completo na Área master;
  - atualizar a Política de Privacidade antes do lançamento;
  - conteúdo real não vai para o Gemini gratuito.

  Substituída por P-009 (detalhamento da dona do produto em 21/10/2026).

- **P-009 · 21/10/2026 · Contato do site vinculado ao perfil e desafios em projetos.** Pedido da dona do produto:
  - o app procura um contato do site com o mesmo e-mail confirmado da conta; se achar, o histórico fica vinculado internamente ao perfil;
  - se o contato foi sobre um projeto (campo assunto), perguntar se o projeto é o mesmo e se a pessoa quer continuar de onde parou; a mensagem do contato pode vir para o campo do desafio, editável;
  - se o contato foi por outro motivo, ele também fica vinculado ao perfil;
  - se foi sobre outro projeto, o painel da organização mostra um card do projeto anterior (aberto, sem continuidade, que pode ser retomado) e o novo projeto;
  - desafios passam a ficar dentro de projetos, que a pessoa pode nomear;
  - fluxo: cadastro pessoal > escolha do pacote e pagamento (por enquanto pulado) > cadastro da empresa ou estabelecimento > projeto (desafio).

  Aguarda proposta do Claude e aprovação.

- **P-005 · Arquivos citados no RAG:**
  - `05-corpus-inicial-protocolos-v0.1.json` foi recebido em 21/10/2026 (D-028);
  - continuam ausentes `SOURCE_CATALOG.json`, `RAG_SOURCE_PLAN.md` e `RAG_INTEGRATION_NOTES.md`, que não bloqueiam o UX-3a.
- ~~**P-008**~~: aprovada em D-029.

Outras pendências de produto (preço, nicho, provedor de IA etc.) estão na seção 14 da visão.

## D-073 · 30/11/2026 · Card do Programa Projeto Piloto no mesmo tipo do card "Seja Parceiro": CardDeConvite do DS (DS 973e3d4; revisão: DS cd30df3)

- **Origem:** card da dona do produto "Alteração no tipo do card" (30/11/2026): "O tipo do card 'Programa Projeto Piloto' tem que ser no mesmo tipo do card 'Seja Parceiro'."
- **Decisão:**
  - o DS não tinha esse tipo de card (o PartnerCard não tem a foto redonda nem a assinatura); ele nasce no DS Dani Moscatelli como `CardDeConvite` (`ui/card-de-convite.tsx`, `htmlDoCardDeConvite` para HTML puro), com o desenho nas classes `.ds-card-convite` (bloco `@ds-css-puro:card-convite`, só neste DS), seção "Seções do site › Card de convite", changelog, catálogo e proposta (`propostas/2026-11-30-card-de-convite.md`), branch `claude/card-convite-pp` do DS (`973e3d4`);
  - medidas tiradas do card "Vamos construir juntos?" no ar a 390, 768 e 1280 px; a página original da Rede de Parceiros troca o `.rp-carta` pelas classes do DS sem mudar o desenho (posição e tamanho de cada peça iguais ao site no ar nas três larguras);
  - o Projeto Piloto adota o mesmo tipo: mesma foto e mesma assinatura do modelo ("Dani Moscatelli / Experience Design Studio"), título todo na cor da marca (como o modelo aparece no ar), mesmos textos, o mesmo botão "Cadastrar minha empresa" (abre a gaveta do cadastro) e o link "Tirar dúvidas no Guia" antes dele, na ponta direita; sai o ícone de prédio;
  - prévia em React: as duas páginas com o `CardDeConvite` (no lugar do PartnerCard); `virtual:pecas-ds.css` passa a juntar sete blocos.
- **Trade-offs:**
  - no Projeto Piloto, o destaque "próximo projeto piloto" deixa de ter outra cor: no modelo, o título aparece todo na cor da marca (no ar, o destaque "juntos" só aparecia com "menos movimento"; agora o título é todo na cor da marca nos dois casos);
  - a foto passa a ser decorativa (texto alternativo vazio), porque a assinatura logo ao lado já diz o nome;
  - com o link, num rodapé estreito (celular e o card de 768 px do Projeto Piloto), botão e link ficam na largura toda, um embaixo do outro (regra do DS: o link nunca fica sozinho embaixo do botão); a seta do botão anda 2 px com o mouse em cima (antes, na Rede de Parceiros, ficava parada);
  - medidas do site que não são tokens (raios de 36/48/56 px, 13 e 15 px de texto, a sombra difusa) ficam como variáveis do bloco.
- **Revisão (01/12/2026, DS `cd30df3`):** correção da dona do produto: "Eu pedi que o tipo do card 'Programa Projeto Piloto' tem que ser o mesmo tipo do card 'Seja Parceiro', mas não pedi para alterar o conteúdo e nem levar minha foto para o card. Onde tem a minha foto entraria o ícone da empresa. É muito mais sobre ser o mesmo tipo de card (cor/diagramação)."
  - o `CardDeConvite` ganha a variação com ícone (no lugar da foto, no mesmo círculo com o mesmo anel rosa suave; base cinza e ícone na cor da marca, como manda a regra do ícone informativo), a assinatura opcional (sem ela, o rodapé tem só as ações) e o destaque no título (`**asteriscos**`);
  - Projeto Piloto: conteúdo exatamente como antes (etiqueta, título com o destaque "próximo projeto piloto" na cor da marca e o resto na cor do texto, texto, "Cadastrar minha empresa →" e "Tirar dúvidas no Guia"); o ícone do prédio do card antigo no lugar da foto; sem foto e sem assinatura; continuam do tipo do "Seja Parceiro" a cor, a diagramação, o anel, a etiqueta, o divisor e o rodapé;
  - cor do título: o tipo segue a linguagem do modelo (título na cor da marca quando não há destaque, como no "Seja Parceiro", que não muda); com um destaque, vale o padrão de título com destaque do site e do card antigo (título na cor do texto e só o destaque na cor da marca), para o destaque continuar sendo destaque.

## D-088 · 06/12/2026 · Cabeçalho da página: trilha só quando há caminho, sem repetir o título (DS Dani Moscatelli `19d66d6`)

- **Origem:** pedidos da dona do produto no DS (06/12/2026): a trilha só aparece nas páginas abertas a partir de outra; mostra só as páginas de cima, sem repetir o título; no celular, "← página de cima" em texto pequeno; nas páginas do menu, sem trilha, os botões ficam ao lado do título, alinhados ao pré-título. Publicado no DS com o "sim" dela (06/12/2026).
- **Decisão:** na área restrita, `naTrilhaDaArea()` sem argumentos não manda trilha (telas do menu: Comunicados, Configurações, Contato, Lançamento, Parceiros, Pesquisas, Reuniões); com argumentos, a trilha mostra as telas de cima (ex.: "Área restrita › Pesquisas" no detalhe de uma pesquisa).
- **Trade-offs:** no celular, as telas do menu deixam de ter o "voltar" no topo (o menu faz esse papel).

## D-089 · 06/12/2026 · Todo cabeçalho com pré-título, título e descrição; nome curto da pesquisa

- **Origem:** pedido da dona do produto (06/12/2026): "quero que todo cabeçalho tenha eyebrown + titulo + descrição", com os botões alinhados ao pré-título; ela validou a lista de textos das telas e aprovou o nome curto "Moda em Curitiba" para a pesquisa (título até cerca de 40 caracteres, de 1 a 4 palavras).
- **Decisão:** pré-título = grupo do menu: "Área restrita" (Início, Contato, Reuniões, Lançamento, Configurações), "Rede de Parceiros" (Parceiros, Comunicados), "Projetos" (Pesquisas) e "Pesquisas" (página de uma pesquisa). Descrições fixas em Contato ("Mensagens recebidas pelo site e e-mails enviados.") e Reuniões ("Suas reuniões agendadas e a conexão com o Google Agenda."), com a contagem depois; Lançamento mostra "Pessoas cadastradas para o aviso de lançamento." enquanto carrega e, depois, o resumo (que já diz isso, sem repetir). A pesquisa ganha `nome_curto` (título da página); o nome completo abre a descrição.
- **Trade-offs:** "Área restrita" se repete como pré-título em cinco telas (são as telas soltas do menu). A coluna nova precisa ser aplicada no Supabase antes da publicação.

## D-090 · 09/12/2026 · Hero das landing pages (início, Projeto Piloto e Rede de Parceiros) com o hero do DS, pela sincronização (DS `componente/ligar-hero-com-aba` 48348e6)

- **Origem:** prints comentados da dona do produto (02/12/2026, card "Site e área administrativa com o design system atual"): vão grande entre a foto e as redes sociais no computador; texto da aba que não aparece; no celular, um pedaço do texto da seção seguinte na primeira tela ("A regra é não mostrar nenhum texto da próxima seção"); o balão do WhatsApp que não aparece. E: "veja se a animação da landing page que foi incluída no DS hoje corresponde ao que foi feito no site. Caso seja diferente atualize e me mande vídeos para eu validar."
- **O que era cada ponto (conferido no site no ar em 09/12/2026, a 1280 × 900, 1366 × 768 e 390 × 844, com animação):** (1) o vão já existe no ar e depende da altura da tela: 69 px em telas de 864 px ou mais de altura e até 199 px em telas baixas (1280 × 720), porque a foto encolhe e as redes ficam presas embaixo; (2) no ar a aba mostra "Saiba mais": o texto sumiu só no recorte das capturas anteriores; (3) já existe no ar: na primeira tela do celular aparece o começo do "Enquanto o novo site…" (página inicial), "Sobre a rede" (Rede de Parceiros); (4) no ar o balão aparece: as capturas anteriores tinham o balão marcado como fechado. A sincronização do DS não causou nenhum dos quatro.
- **Animação:** a do DS (hero com a aba Saiba mais, dois estados no celular e no tablet: tocar na aba ou deslizar para cima faz o cartão subir num movimento só e grudar abaixo do cabeçalho; a aba vira Saiba mais ↑ e devolve o hero) é diferente da do site no ar (rolagem contínua, com a folha subindo junto do dedo). No computador, as duas são iguais (rolagem suave até a seção seguinte).
- **Decisão:** as três landing pages em HTML puro passam a usar o hero do DS, pela sincronização: as classes `.ds-hero-com-aba` (já no site) e a função nova do DS `ligarHeroComAba` (`ui/ligar-hero-com-aba.ts`, a mesma lógica do componente React, proposta em `propostas/2026-12-02-ligar-hero-com-aba.md` no DS). Saem as cópias próprias do hero (alça, tampa, recortes e scripts de rolagem). No celular, a primeira tela termina na espiada do DS (96 px), sem nenhum texto da seção seguinte: a faixa fica só com o botão do WhatsApp e o balão. No computador, a foto e as redes sociais ficam sempre a 64 px (`--space-16`) e o grupo fica no meio da coluna.
- **Trade-offs:** no computador, em telas de 864 px ou mais de altura, a distância foto → redes passa de 69 px para 64 px (a foto desce 2,5 px e as redes sobem 2,5 px); em telas mais baixas, o vão de até 199 px vira 64 px. No celular, a foto do hero fica um pouco menor (a espiada ocupa 96 px da primeira tela) e o jeito de rolar muda (dois estados em vez de rolagem contínua); ainda sem teste num iPhone de verdade. O DS precisa do "sim" para o `componente/ligar-hero-com-aba` entrar no `main`; até lá, a `design-system/versao.txt` deste branch aponta para o commit do branch do DS.

