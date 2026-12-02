// HTML compartilhado do cabeçalho e da gaveta de contato. É inserido no build (plugin em vite.config.ts)
// nos comentários <!-- @cabecalho:inicio|projeto|parceiros --> e <!-- @gaveta --> de cada página.
// Classes Tailwind daqui são lidas pelo CSS das páginas via src/compartilhado/menu.css (@source).

type Pagina = 'inicio' | 'projeto' | 'parceiros';

const ITENS: { id: Pagina; href: string; texto: string; evento: string }[] = [
  { id: 'inicio', href: '/', texto: 'Home', evento: 'clique_home' },
  { id: 'projeto', href: '/projeto-piloto/', texto: 'Projeto Piloto', evento: 'clique_projeto_piloto' },
  { id: 'parceiros', href: '/rede-parceiros/', texto: 'Seja Parceiro', evento: 'clique_quero_ser_parceiro' },
];

const evento = (nome: string) => `onclick="window.dmEvento &amp;&amp; window.dmEvento('${nome}')"`;
const atual = (id: Pagina, pagina: Pagina) => (id === pagina ? ' aria-current="page"' : '');

export function cabecalhoHtml(pagina: Pagina): string {
  const links = ITENS.map((i) => `<a href="${i.href}"${atual(i.id, pagina)} ${evento(i.evento)} class="text-sm font-semibold text-ds-fg no-underline underline-offset-[6px] decoration-2 whitespace-nowrap transition-colors hover:text-brand-red aria-[current=page]:text-brand-red aria-[current=page]:underline">${i.texto}</a>`).join('\n    ');
  const linksMobile = ITENS.map((i) => `<a href="${i.href}"${atual(i.id, pagina)} ${evento(i.evento)} class="flex items-center justify-between px-4 py-3.5 rounded-xl text-[15px] font-semibold text-ds-fg hover:bg-ds-muted aria-[current=page]:bg-ds-primary-muted aria-[current=page]:text-ds-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ds-ring">${i.texto}<svg aria-hidden="true" viewBox="0 0 24 24" class="w-4 h-4 text-ds-primary" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></a>`).join('\n  ');
  return `<!-- Cabeçalho (componente compartilhado: src/compartilhado/partes.ts) -->
<div id="site-header" class="site-header sticky top-0 z-30 w-full font-sans text-ds-fg">
<header class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 md:py-4 flex items-center justify-between gap-3 sm:gap-4">
  <a href="/" class="flex items-center shrink-0 h-10 sm:h-12" aria-label="Dani Moscatelli Experience Design Studio: página inicial">
    <img alt="" class="logo-icone h-10 sm:h-11 w-auto object-contain sm:hidden" src="/favicon-dm.png">
    <img alt="" class="logo-completo hidden sm:block sm:h-12 w-auto object-contain" src="/logo-dm.png">
  </a>
  <div class="flex items-center gap-3 sm:gap-4 md:gap-6">
  <nav aria-label="Principal" class="hidden md:flex items-center gap-5 lg:gap-6">
    ${links}
  </nav>
  <div class="relative hidden md:block">
  <button type="button" data-open-contact class="btn-contato inline-flex items-center justify-center px-4 sm:px-6 py-2.5 rounded-full border text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer">Contato</button>
  </div>
  <button type="button" id="menu-botao" aria-expanded="false" aria-controls="menu-mobile" aria-label="Abrir menu" data-ds-dica="Abrir menu" data-ds-dica-lado="esquerda" class="md:hidden -mr-1 w-11 h-11 flex items-center justify-center rounded-full text-ds-fg hover:bg-ds-muted transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ds-ring">
    <svg aria-hidden="true" viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path data-menu="aberto" d="M4 7h16M4 12h16M4 17h16"/><path data-menu="fechado" class="hidden" d="M18 6 6 18M6 6l12 12"/></svg>
  </button>
  </div>
</header>
<div id="menu-fundo" class="menu-fundo md:hidden" aria-hidden="true"></div>
<nav id="menu-mobile" aria-label="Menu" class="menu-sheet md:hidden bg-white text-ds-fg">
  <div class="menu-sheet-topo"><span class="menu-sheet-alca" aria-hidden="true"></span><button type="button" id="menu-fechar" aria-label="Fechar menu" data-ds-dica="Fechar menu" data-ds-dica-lado="esquerda" class="menu-sheet-fechar"><svg aria-hidden="true" viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
  ${linksMobile}
  <button type="button" data-open-contact class="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-(color:--primary) hover:bg-(color:--primary-hover) text-white text-[15px] font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ds-ring"><svg aria-hidden="true" viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>Contato</button>
</nav>
</div>`;
}

// Gaveta de contato (D-078, opção B aprovada em 01/12/2026): o mesmo desenho e o mesmo comportamento da gaveta da
// prévia em React (apps/site/src/compartilhado/site/GavetaDeContato.tsx), montada em HTML puro com as peças do DS:
// SidePanel (faixas .ds-painel-lateral__…), EtiquetaComMarcador (.ds-etiqueta-marcador, a mesma saída do
// htmlDaEtiquetaComMarcador), Campo, CampoDeEmail, CampoDeTelefone, GradeDeCampos, RadioGroup + OpcaoDeRadio (lista de
// opções), Select, Textarea, Checkbox, MensagemDeErro, Alert, BotaoDeEnvio, EstadoFinal e Button de contorno. O desenho
// de cada peça fica em src/compartilhado/menu.css (classes .contato-…, só com os tokens do DS); o comportamento, em
// src/compartilhado/menu.ts. Os atributos data-slot são os mesmos dos componentes do DS. Os nomes dos campos (name) e
// os valores das opções são os de sempre: a linha gravada em "contatos" não muda.
const svg = (corpo: string, classe: string, largura = 2) =>
  `<svg class="${classe}" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${largura}" stroke-linecap="round" stroke-linejoin="round">${corpo}</svg>`;
const ICONE_X = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
const ICONE_SETA_BAIXO = '<path d="m6 9 6 6 6-6"/>';
const ICONE_CHECK = '<path d="M20 6 9 17l-5-5"/>';
const ICONE_ALERTA = '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>'; // erro: o X no círculo (CircleX), o ícone de erro do DS
const ICONE_SETA_DIREITA = '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>';
const ICONE_CARREGANDO = '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>';
const ICONE_SUCESSO = '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>';
const ICONE_CADEADO = '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';

const ASTERISCO = '<span aria-hidden="true" class="contato-asterisco"> *</span>';
/** MensagemDeErro do DS: escondida até a validação; o texto vem de menu.ts. */
const erroHtml = (id: string) =>
  `<p id="${id}-erro" class="contato-erro" data-slot="mensagem-de-erro" hidden><span aria-hidden="true" class="contato-erro__icone">!</span><span class="contato-erro__texto"></span></p>`;
/** Campo do DS: rótulo, controle e mensagem de erro (o controle vem pronto). */
const campoHtml = (id: string, rotulo: string, controle: string, depois = '') =>
  `<div class="contato-campo" data-slot="campo">
        <label for="${id}" class="contato-rotulo">${rotulo}${ASTERISCO}</label>
        ${controle}${depois}
        ${erroHtml(id)}
      </div>`;
const entradaHtml = (id: string, nome: string, atributos: string) =>
  `<input id="${id}" name="${nome}" class="contato-controle" required ${atributos}>`;
const selecaoHtml = (id: string, nome: string, vazio: string, opcoes: string[], extra = '') =>
  `<div class="contato-selecao"><select id="${id}" name="${nome}" class="contato-controle contato-controle--selecao" required>
          <option value="" disabled selected>${vazio}</option>
          ${opcoes.map((o) => `<option>${o}</option>`).join('\n          ')}${extra}
        </select>${svg(ICONE_SETA_BAIXO, 'contato-selecao__seta')}</div>`;

const TIPOS_DE_NEGOCIO: { valor: string; descricao?: string }[] = [
  { valor: 'Um produto/serviço digital', descricao: '(SaaS, E-commerce, Marketplace, APP, Sistema, Software, etc.)' },
  { valor: 'Um Negócio Físico', descricao: '(Clínicas, Salões, Petshops, Hotéis, Restaurantes, Cafés e Bares, etc.)' },
  { valor: 'Um Negócio Físico e Digital' },
  { valor: 'Outro' },
];
/** OpcaoDeRadio do DS: rádio à esquerda (20 px; 44 px de toque), título na linha dele e descrição em cinza, sem borda. */
const opcaoHtml = ({ valor, descricao }: { valor: string; descricao?: string }, i: number) => {
  const id = `contato-negocio-${i + 1}`;
  const descrito = descricao ? ` aria-describedby="${id}-descricao"` : '';
  return `<div class="contato-opcao" data-slot="opcao-de-radio">
            <span class="contato-opcao__marca"><input type="radio" id="${id}" name="tipo_negocio" value="${valor}" class="contato-opcao__radio" aria-labelledby="${id}-titulo"${descrito}><span class="contato-opcao__circulo" data-slot="radio-group-circulo" aria-hidden="true"></span></span>
            <label for="${id}" class="contato-opcao__texto"><span id="${id}-titulo" class="contato-opcao__titulo">${valor}</span>${descricao ? `<span id="${id}-descricao" class="contato-opcao__descricao">${descricao}</span>` : ''}</label>
          </div>`;
};
/** Checkbox do DS com o rótulo ao lado (os dias). */
const diaHtml = (dia: string) =>
  `<div class="contato-dia"><span class="contato-caixa"><input type="checkbox" id="contato-dia-${dia}" name="dias" value="${dia}" class="contato-caixa__input"><span class="contato-caixa__desenho" data-slot="checkbox-caixa" aria-hidden="true">${svg(ICONE_CHECK, 'contato-caixa__check', 3)}</span></span><label for="contato-dia-${dia}" class="contato-dia__rotulo">${dia}</label></div>`;

export const GAVETA_HTML = `<!-- Gaveta de contato (componente compartilhado: src/compartilhado/partes.ts; desenho em menu.css, comportamento em menu.ts) -->
<div id="drawer-backdrop" aria-hidden="true" class="contato-fundo fixed inset-0 z-40 transition-opacity duration-300 ease-in-out opacity-0 pointer-events-none"></div>
<div id="contact-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" aria-describedby="drawer-desc" class="contato-gaveta fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[500px] md:w-[540px] max-w-full bg-white text-ds-fg shadow-ds-xl sm:rounded-l-3xl transition-transform duration-300 ease-in-out flex flex-col overflow-hidden translate-x-full invisible">
  <div id="drawer-header" class="ds-painel-lateral__topo contato-topo" data-slot="side-panel-header">
    <div class="contato-topo__etiqueta"><span class="ds-etiqueta-marcador ds-etiqueta-marcador--pequena"><span class="ds-etiqueta-marcador__ponto" aria-hidden="true"></span><span class="ds-etiqueta__texto">Contato &amp; Parcerias</span></span></div>
    <h2 id="drawer-title" class="contato-topo__titulo">Inicie uma conversa</h2>
    <p id="drawer-desc" class="contato-topo__descricao">Preencha os dados abaixo que em breve entrarei em contato para agendar uma conversa e apresentar uma proposta para o seu desafio.</p>
    <button type="button" id="btn-close-drawer" aria-label="Fechar formulário de contato" data-ds-dica="Fechar" data-ds-dica-lado="esquerda" class="contato-fechar">${svg(ICONE_X, 'contato-fechar__icone')}</button>
  </div>

  <div class="ds-painel-lateral__corpo contato-corpo custom-scroll" data-slot="side-panel-body">
    <form id="contact-form" novalidate class="contato-form">
      ${campoHtml('contato-nome', 'Nome completo', entradaHtml('contato-nome', 'nome', 'type="text" autocomplete="name"'))}
      <div class="contato-campo-de-email" data-slot="campo-de-email">
      ${campoHtml('contato-email', 'E-mail corporativo', entradaHtml('contato-email', 'email', 'type="email" inputmode="email" autocomplete="email" placeholder="nome@exemplo.com"'), `
        <span class="ds-so-leitor" aria-live="polite"></span>
        <div class="contato-sugestoes" data-slot="sugestoes-de-email" hidden></div>`)}
      </div>
      ${campoHtml('contato-telefone', 'Telefone / WhatsApp', entradaHtml('contato-telefone', 'telefone', 'type="tel" inputmode="tel" autocomplete="tel" placeholder="(41) 99999-9999"'))}
      <div class="contato-grade" data-slot="grade-de-campos"><div class="contato-grade__itens">
      ${campoHtml('contato-empresa', 'Nome da Empresa', entradaHtml('contato-empresa', 'empresa', 'type="text" autocomplete="organization"'))}
      ${campoHtml('contato-cargo', 'Cargo / Função', entradaHtml('contato-cargo', 'cargo', 'type="text" autocomplete="organization-title"'))}
      </div></div>

      <div id="contato-negocio-bloco" class="contato-grupo">
        <span id="contato-negocio" class="contato-rotulo">Qual é o seu tipo de negócio?${ASTERISCO}</span>
        <div role="radiogroup" aria-labelledby="contato-negocio" aria-required="true" class="contato-opcoes" data-slot="radio-group">
          ${TIPOS_DE_NEGOCIO.map(opcaoHtml).join('\n          ')}
        </div>
        <div id="contato-negocio-outro-bloco" class="contato-outro" hidden>
          <input id="contato-negocio-outro" name="tipo_negocio_outro" type="text" class="contato-controle" aria-label="Descreva o seu tipo de negócio" placeholder="Descreva brevemente">
          ${erroHtml('contato-negocio-outro')}
        </div>
        ${erroHtml('contato-negocio')}
      </div>

      ${campoHtml('contato-assunto', 'Assunto', selecaoHtml('contato-assunto', 'assunto', 'Escolha o assunto', ['Diagnóstico ou orçamento de projeto', 'Palestra, aula ou conteúdo', 'Parceria ou colaboração', 'Imprensa ou divulgação'], `
          <!-- Oculta enquanto o Programa Projeto Piloto não estiver ativo: <option>Inscrição para o Programa Projeto Piloto</option> -->
          <option>Outro</option>`))}

      ${campoHtml('contato-mensagem', 'Conte um pouco sobre seu desafio', '<textarea id="contato-mensagem" name="mensagem" rows="3" class="contato-controle contato-controle--texto" required aria-describedby="contato-mensagem-ajuda"></textarea>', `
        <p id="contato-mensagem-ajuda" class="contato-ajuda">Quais objetivos, dores ou ideias você gostaria de trabalhar conosco?</p>`)}

      <div class="contato-grade" data-slot="grade-de-campos"><div class="contato-grade__itens">
        <fieldset id="contato-dias" class="contato-dias" aria-describedby="contato-dias-descricao">
          <legend class="contato-rotulo">Melhor dia da semana para falar${ASTERISCO}</legend>
          <p id="contato-dias-descricao" class="contato-ajuda contato-dias__descricao">Selecione uma ou mais opções conforme sua disponibilidade.</p>
          <div class="contato-dias__opcoes">
            ${['Seg', 'Ter', 'Qua', 'Qui', 'Sex'].map(diaHtml).join('\n            ')}
          </div>
          ${erroHtml('contato-dias')}
        </fieldset>
        ${campoHtml('contato-periodo', 'Período (preferência)', selecaoHtml('contato-periodo', 'periodo', 'Escolha o período', ['Manhã', 'Tarde', 'Flexível']))}
      </div></div>

      <div id="contact-error" class="ds-alerta" data-slot="alert" role="alert" hidden>${svg(ICONE_ALERTA, 'ds-alerta__icone')}<p id="contact-error-titulo" class="ds-alerta__titulo"></p><p id="contact-error-descricao" class="ds-alerta__descricao"></p></div>
    </form>

    <div id="contact-success" class="contato-sucesso" data-slot="estado-final" role="status" hidden>
      <span class="contato-sucesso__icone" aria-hidden="true">${svg(ICONE_SUCESSO, 'contato-sucesso__svg')}</span>
      <h3 id="contact-success-title" class="contato-sucesso__titulo" tabindex="-1">Mensagem enviada com sucesso!</h3>
      <p class="contato-sucesso__texto">Entraremos em contato em breve para agendarmos a nossa conversa.</p>
      <div class="contato-sucesso__acoes" data-slot="estado-acoes"><button type="button" id="btn-success-close" class="contato-botao-contorno">Fechar</button></div>
    </div>
  </div>

  <!-- Faixas do painel lateral do DS (.ds-painel-lateral__acoes e __rodape, virtual:pecas-ds.css): sem linha acima do
       botão; a barra de ação espelha o degradê do cabeçalho e o formulário rola por baixo dele. -->
  <div id="drawer-submit-bar" class="ds-painel-lateral__acoes contato-acoes" data-slot="side-panel-actions">
    <button type="submit" form="contact-form" id="btn-submit-contact" class="contato-enviar" data-slot="botao-de-envio" data-estado="parado">
      <span class="contato-enviar__conteudo" data-estado="parado"><span id="btn-submit-label">Solicitar reunião</span>${svg(ICONE_SETA_DIREITA, 'contato-enviar__icone')}</span>
      <span class="contato-enviar__conteudo" data-estado="enviando">${svg(ICONE_CARREGANDO, 'contato-enviar__icone contato-enviar__girando')}Enviando…</span>
      <span class="ds-so-leitor" aria-live="polite" id="btn-submit-anuncio"></span>
    </button>
  </div>
  <div id="drawer-footer" class="ds-painel-lateral__rodape contato-acoes" data-slot="side-panel-footer">${svg(ICONE_CADEADO, '')} Ambiente seguro.</div>
</div>
`;

// Rodapé padrão (mesma estrutura em todas as páginas), em versão clara ou escura conforme o estilo de cada página.
// Inserido no build no comentário <!-- @rodape:claro|escuro -->, dentro do <footer> de cada página.
const LINKS_RODAPE: { href: string; texto: string }[] = [
  { href: '/', texto: 'Home' },
  { href: '/projeto-piloto/', texto: 'Projeto Piloto' },
  { href: '/rede-parceiros/', texto: 'Seja Parceiro' },
  { href: '/privacidade/', texto: 'Política de privacidade' },
];

export function rodapeHtml(variante: 'claro' | 'escuro'): string {
  const logo = variante === 'escuro' ? '/logo-dm-fundo-escuro.svg' : '/logo-dm.png';
  const links = LINKS_RODAPE.map((l) => `<a href="${l.href}">${l.texto}</a>`).join('\n        ');
  return `<!-- Rodapé (componente compartilhado: src/compartilhado/partes.ts) -->
  <div class="rodape rodape-${variante}">
    <div class="rodape-topo">
      <a class="rodape-logo" href="/"><img alt="Dani Moscatelli Experience Design Studio: página inicial" src="${logo}"></a>
      <nav aria-label="Rodapé" class="rodape-links">
        ${links}
        <button type="button" data-preferencias-cookies>Preferências de cookies</button>
        <a href="/admin/">Área restrita</a>
      </nav>
    </div>
    <div class="rodape-base">
      <p>© 2026 Dani Moscatelli Experience Design Studio. Todos os direitos reservados. <span aria-hidden="true">•</span> Curitiba - PR</p>
      <p>Desenvolvido a partir de <a class="rodape-ds" href="https://designsystem.danimoscatelli.com.br/" target="_blank" rel="noopener">Dani Moscatelli - Design System<span class="sr-only"> (abre em nova aba)</span></a></p>
    </div>
  </div>`;
}

// Versão compacta (página "Em breve"): sem logo nem links de navegação, que já estão no cabeçalho.
export function rodapeCompactoHtml(): string {
  return `<!-- Rodapé compacto (componente compartilhado: src/compartilhado/partes.ts) -->
  <div class="rodape rodape-claro rodape-compacto">
    <div class="rodape-base">
      <div>
        <p>© 2026 Dani Moscatelli Experience Design Studio. Todos os direitos reservados. <span aria-hidden="true">•</span> Curitiba - PR</p>
      </div>
      <nav aria-label="Rodapé" class="rodape-links">
        <a href="/privacidade/">Política de privacidade</a>
        <button type="button" data-preferencias-cookies>Preferências de cookies</button>
        <a href="/admin/">Área restrita</a>
        <a href="https://designsystem.danimoscatelli.com.br/" target="_blank" rel="noopener">Design System<span class="sr-only"> (abre em nova aba)</span></a>
      </nav>
    </div>
  </div>`;
}

// Botão flutuante do WhatsApp: o BotaoWhatsApp do design system em HTML puro (o mesmo que htmlDoBotaoWhatsApp, de
// apps/site/src/components/ui/botao-whatsapp.tsx, monta), com as classes .ds-botao-whatsapp do bloco "@ds-css-puro"
// (virtual:pecas-ds.css, importado em menu.ts). Inserido no build no comentário <!-- @botao-whatsapp -->.
// data-whatsapp-flutuante: o cadastro embutido (modal) esconde o botão por esse atributo. O último bloco da página (o
// rodapé) leva .ds-espaco-botao-whatsapp, para o botão não cobrir o fim do conteúdo.
const MENSAGEM_WHATSAPP = 'Olá, Dani! Vim pelo site danimoscatelli.com.br e gostaria de conversar sobre um projeto.';
const ICONE_WHATSAPP = '<svg class="ds-botao-whatsapp__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.21-3.6.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.04c0-5.24 4.27-9.5 9.52-9.5a9.44 9.44 0 0 1 6.72 2.79 9.43 9.43 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5zm8.09-17.59A11.36 11.36 0 0 0 12.05.56C5.75.56.62 5.68.62 11.98c0 2.01.53 3.98 1.53 5.71L.53 23.6l6.06-1.59a11.4 11.4 0 0 0 5.45 1.39h.01c6.3 0 11.43-5.13 11.43-11.43 0-3.05-1.19-5.92-3.35-8.08z"/></svg>';
export const BOTAO_WHATSAPP_HTML = `<!-- Botão flutuante do WhatsApp (BotaoWhatsApp do design system; src/compartilhado/partes.ts) -->
<a class="ds-botao-whatsapp" data-whatsapp-flutuante href="https://wa.me/5541997485414?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}" target="_blank" rel="noopener" aria-label="Conversar com a Dani no WhatsApp (abre em nova aba)" data-ds-dica="Conversar no WhatsApp" data-ds-dica-lado="esquerda">${ICONE_WHATSAPP}</a>`;

// Aviso "Tem um projeto?" ao lado do botão do WhatsApp (em todas as páginas com o botão, desde 01/12/2026): o AvisoDoWhatsApp do design system em
// HTML puro (o mesmo que htmlDoAvisoDoWhatsApp monta), com as classes .ds-aviso-whatsapp do bloco "@ds-css-puro". Desde
// 30/11/2026 (decisão da dona do produto: "Pode atualizar para o modelo do tooltip do DS e fazer ele abrir do lado
// esquerdo pra não ficar acima dos ícones de redes sociais"), é o balão do DS à esquerda do botão. Inserido no build no
// comentário <!-- @aviso-whatsapp -->; fechar e lembrar na sessão ficam em menu.ts.
const ICONE_LAMPADA = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>';
const ICONE_FECHAR = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
export const AVISO_WHATSAPP_HTML = `<!-- Aviso "Tem um projeto?" (AvisoDoWhatsApp do design system; src/compartilhado/partes.ts) -->
<div class="ds-aviso-whatsapp"><a class="ds-aviso-whatsapp__acao" href="https://wa.me/5541997485414?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}" target="_blank" rel="noopener"><span class="ds-aviso-whatsapp__icone" aria-hidden="true">${ICONE_LAMPADA}</span><span class="ds-aviso-whatsapp__textos"><span class="ds-aviso-whatsapp__titulo">Tem um projeto?</span> <span class="ds-aviso-whatsapp__texto">Vamos conversar sobre ele.</span><span class="ds-so-leitor"> Conversar com a Dani no WhatsApp (abre em nova aba)</span></span></a><button type="button" class="ds-aviso-whatsapp__fechar" aria-label="Fechar aviso">${ICONE_FECHAR}</button></div>`;
