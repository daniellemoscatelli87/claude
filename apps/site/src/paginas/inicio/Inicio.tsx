// Página inicial (index.html), em React com o DS (D-053, lote S3). Mesmos textos, endereço, cabeça, formulário
// "Notificar lançamento" e eventos de medição. Peças do DS em cada seção: ver docs/engineering/SITE_REACT.md, seção 6c.
import { useEffect, useState } from "react";
import { Bell, CircleCheck, Handshake, Users } from "lucide-react";
import { AvisoDoWhatsApp } from "@/components/ui/botao-whatsapp";
import { CampoComBotao, type EstadoDoCampoComBotao } from "@/components/ui/campo-com-botao";
import { CardDeArtigo } from "@/components/ui/card-de-artigo";
import { CardDeDepoimento } from "@/components/ui/card-de-depoimento";
import { CardDeRedeSocial } from "@/components/ui/card-de-rede-social";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { FaixaDeLogos } from "@/components/ui/faixa-de-logos";
import { GradeDeCards } from "@/components/ui/grade-de-cards";
import { Heading } from "@/components/ui/heading";
import { GrupoDeRedesSociais, LinkDeRedeSocial } from "@/components/ui/link-de-rede-social";
import { LinkSaibaMais } from "@/components/ui/link-saiba-mais";
import { GrupoDePilulasDeDestaque, PilulaDeDestaque } from "@/components/ui/pilula-de-destaque";
import { LuzesDifusas } from "@/components/ui/luzes-difusas";
import { EtiquetaComMarcador, EtiquetaDeSecao } from "@/components/ui/etiqueta";
import { SurgirAoRolar } from "@/components/ui/surgir-ao-rolar";
import { Dica } from "@/components/ui/tooltip";
import { CabecalhoDeSecao } from "@/compartilhado/site/CabecalhoDeSecao";
import { CascaDoSite } from "@/compartilhado/site/CascaDoSite";
import { registrarEvento } from "@/compartilhado/site/navegacao";
import { ARTIGOS, DEPOIMENTOS, LOGOS } from "./conteudo";
import { TEMPO_DO_OBRIGADO, TEXTOS_DO_AVISO, gravarAvisoDeLancamento, validarEmailDoAviso } from "./notificar";

const REDES: { href: string; rotulo: string; rede: string; marca: "linkedin" | "instagram" }[] = [
  { href: "https://www.linkedin.com/in/danimoscatelli/", rotulo: "Perfil Profissional", rede: "linkedin_perfil", marca: "linkedin" },
  { href: "https://www.linkedin.com/company/danimoscatellistudio/", rotulo: "Página da Empresa", rede: "linkedin_empresa", marca: "linkedin" },
  { href: "https://www.instagram.com/danimoscatellistudio", rotulo: "Instagram", rede: "instagram", marca: "instagram" },
];

/** Trechos entre ** em negrito (os destaques dos depoimentos, como na página de HTML). */
function comNegrito(texto: string) {
  return texto.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));
}

/** "Notificar lançamento": o CampoComBotao do DS (29/11/2026, "Opção B"), com os mesmos textos, ids e evento. */
function AvisoDeLancamento() {
  const [estado, setEstado] = useState<EstadoDoCampoComBotao>("ocioso");

  const enviar = async (email: string) => {
    setEstado("enviando");
    try {
      await gravarAvisoDeLancamento(email);
      setEstado("sucesso");
      registrarEvento("cadastro_lancamento", { origem: "pagina_inicial" });
    } catch (falha) {
      console.error(falha);
      setEstado("erro");
    }
  };

  return (
    <CampoComBotao
      id="notify-form"
      idDoCampo="notify-email"
      rotulo="Seu e-mail corporativo"
      textoDoBotao={TEXTOS_DO_AVISO.parado}
      icone={<Bell aria-hidden />}
      estado={estado}
      mensagens={{ enviando: TEXTOS_DO_AVISO.enviando, sucesso: TEXTOS_DO_AVISO.feito, invalido: TEXTOS_DO_AVISO.invalido, erro: TEXTOS_DO_AVISO.falha }}
      validar={(v) => !validarEmailDoAviso(v)}
      onEnviar={enviar}
      onValorChange={() => { if (estado === "erro") setEstado("ocioso"); }}
      voltarApos={TEMPO_DO_OBRIGADO}
      onVoltar={() => setEstado("ocioso")}
      className="w-full max-w-xl"
    />
  );
}

function Depoimentos() {
  const [api, setApi] = useState<CarouselApi>();
  const [atual, setAtual] = useState(1);
  useEffect(() => {
    if (!api) return;
    const mudar = () => setAtual(api.selectedScrollSnap() + 1);
    mudar();
    api.on("select", mudar);
    api.on("reInit", mudar);
    return () => {
      api.off("select", mudar);
      api.off("reInit", mudar);
    };
  }, [api]);
  const total = api ? api.scrollSnapList().length : DEPOIMENTOS.length;

  return (
    <Carousel setApi={setApi} opts={{ align: "start" }} aria-label="Depoimentos" className="flex flex-col">
      {/* 16 px em cima e 80 px embaixo: a subida de 6 px e a sombra do hover não são cortadas pelo carrossel */}
      <CarouselContent className="items-stretch pt-4 pb-20">
        {DEPOIMENTOS.map((d) => (
          <CarouselItem key={d.nome} className="sm:basis-1/2 lg:basis-1/3">
            <CardDeDepoimento nome={d.nome} cargo={d.cargo} foto={d.foto}>
              {comNegrito(d.texto)}
            </CardDeDepoimento>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="flex items-center justify-center gap-4">
        {/* Dica do DS (padrão de tooltips de 30/11/2026); o CarouselPrevious não repassa a ref, por isso o gatilho é a caixa. */}
        <Dica texto="Depoimentos anteriores"><span className="inline-flex"><CarouselPrevious aria-label="Depoimentos anteriores" className="static size-11 translate-y-0" /></span></Dica>
        <p className="min-w-16 text-center text-body-sm tabular-nums text-muted-foreground" aria-live="polite">
          {atual} de {total}
        </p>
        <Dica texto="Próximos depoimentos"><span className="inline-flex"><CarouselNext aria-label="Próximos depoimentos" className="static size-11 translate-y-0" /></span></Dica>
      </div>
    </Carousel>
  );
}

export function Inicio() {
  return (
    <CascaDoSite
      atual="inicio"
      posicaoDoCabecalho="fixed"
      rodape="claro"
      flutuantes={
        // Balão do DS à esquerda do botão do WhatsApp (decisão da dona do produto, 30/11/2026); número e mensagem: os
        // padrões do DS Dani Moscatelli. A chave da sessão é a mesma das páginas em HTML.
        <AvisoDoWhatsApp
          titulo="Tem um projeto?"
          texto="Vamos conversar sobre ele."
          chaveDaSessao="cta-contato-fechado"
          onAcao={() => registrarEvento("clique_aviso_whatsapp")}
        />
      }
    >
      <main id="conteudo" className="bg-card">
        {/* Hero */}
        <section aria-labelledby="ih-titulo" className="relative overflow-hidden bg-background px-4 pb-8 pt-28 sm:px-6 lg:px-8 lg:pt-32">
          <LuzesDifusas variante="hero" dissolver />
          <div className="relative z-[1] mx-auto grid max-w-7xl gap-10 xl:grid-cols-2 xl:gap-x-14 xl:gap-y-8">
            <SurgirAoRolar escalonar className="flex flex-col items-start gap-6 xl:col-start-1 xl:row-start-1">
              <EtiquetaComMarcador className="lg:hidden">Meaningful Experiences</EtiquetaComMarcador>
              <EtiquetaComMarcador className="hidden lg:inline-flex">Em breve</EtiquetaComMarcador>
              <Heading level={1} id="ih-titulo" size="hero" className="text-balance">
                Para que a experiência **prometida** seja a experiência **entregue**.
              </Heading>
              <div className="flex max-w-xl flex-col gap-3 text-body leading-relaxed text-muted-foreground sm:text-body-lg">
                <p className="hidden lg:block">Nem sempre o problema está onde aparece. Reclamações, clientes que não voltam ou serviços que não funcionam como deveriam podem revelar falhas que vão além do atendimento.</p>
                <p className="lg:hidden">Para isso o studio investiga a experiência do cliente e os bastidores do negócio para identificar falhas e desenvolver soluções que melhorem serviços, processos e resultados.</p>
                <p className="hidden lg:block">Investigo a experiência do cliente e os bastidores do negócio para identificar as causas desses problemas e desenvolver soluções que melhorem serviços, processos e resultados.</p>
              </div>
            </SurgirAoRolar>

            <div className="relative flex justify-center xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:items-center">
              <picture>
                <source media="(max-width: 1023px)" srcSet="/dani-post-its-mobile.webp" type="image/webp" width={941} height={1672} />
                <img
                  src="/dani-post-its.webp"
                  width={1341}
                  height={1173}
                  {...{ fetchpriority: "high" }}
                  alt="Dani Moscatelli - Metodologia & Visão Sistêmica de Design de Experiência"
                  className="h-auto max-h-112 w-full object-contain xl:max-h-150"
                />
              </picture>
            </div>

            <SurgirAoRolar escalonar className="flex flex-col items-start gap-6 xl:col-start-1 xl:row-start-2">
              {/* no celular, "Em breve" fica abaixo da foto, como etiqueta de seção (como na página original, 29/11/2026) */}
              <EtiquetaDeSecao className="lg:hidden">Em breve</EtiquetaDeSecao>
              <p className="max-w-xl text-body font-semibold leading-relaxed text-foreground sm:text-body-lg">
                Enquanto o novo site do estúdio ganha forma, sigo atendendo projetos de experiência digital, física e híbrida. Deixe seu e-mail para acompanhar o lançamento ou vamos conversar sobre os desafios do seu negócio.
              </p>
              <AvisoDeLancamento />
            </SurgirAoRolar>

            <div className="flex flex-col items-start gap-3 xl:col-start-2 xl:row-start-3 xl:items-center">
              <p className="text-body font-semibold text-foreground sm:text-body-lg">Me siga nas redes sociais:</p>
              <GrupoDeRedesSociais aria-label="Redes sociais" className="xl:justify-center">
                {REDES.map(({ href, rotulo, rede, marca }) => (
                  <LinkDeRedeSocial key={rede} rede={marca} href={href} onClick={() => registrarEvento("clique_rede_social", { rede })}>
                    {rotulo}
                  </LinkDeRedeSocial>
                ))}
              </GrupoDeRedesSociais>
            </div>
          </div>
          <div className="relative z-[1] mt-10 flex justify-center">
            <LinkSaibaMais href="#depoimentos" />
          </div>
        </section>

        {/* Prova social e reconhecimento */}
        <section id="depoimentos" aria-labelledby="depoimentos-titulo" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-10">
            <CabecalhoDeSecao id="depoimentos-titulo" selo="Prova Social & Reconhecimento" titulo="Depoimentos reais de quem **construiu e transformou comigo**">
              <p className="text-body leading-relaxed text-muted-foreground sm:text-body-lg">
                Recomendações e avaliações registradas publicamente no LinkedIn por líderes, pares e clientes ao longo de mais de 15 anos de trajetória em Design e Inovação.
              </p>
              <GrupoDePilulasDeDestaque aria-label="Destaques">
                <PilulaDeDestaque icone={CircleCheck}>35 recomendações</PilulaDeDestaque>
                <PilulaDeDestaque icone={Handshake}>Excelência e compromisso</PilulaDeDestaque>
                <PilulaDeDestaque icone={Users}>Líderes, clientes & pares</PilulaDeDestaque>
              </GrupoDePilulasDeDestaque>
            </CabecalhoDeSecao>

            <Depoimentos />

            <CardDeRedeSocial
              className="mx-auto w-full max-w-5xl"
              titulo="Veja todas as 35 recomendações na íntegra"
              descricao="Todas as avaliações acima são verificáveis e foram registradas por profissionais e clientes diretamente no perfil da Dani Moscatelli no LinkedIn."
              href="https://www.linkedin.com/in/danimoscatelli/"
              rotuloDoBotao="Acessar Recomendações no LinkedIn"
            />
          </div>
        </section>

        {/* Insights e artigos */}
        <section id="artigos" aria-labelledby="artigos-titulo" className="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="mx-auto flex max-w-5xl flex-col gap-10">
            <CabecalhoDeSecao id="artigos-titulo" selo="INSIGHTS & ARTIGOS" titulo="Pensamentos e visões sobre **experiência e estratégia**">
              <p className="text-body leading-relaxed text-muted-foreground sm:text-body-lg">
                Reflexões sobre design centrado no humano, arquitetura de ecossistemas e a transformação de produtos em relações duradouras.
              </p>
            </CabecalhoDeSecao>
            <SurgirAoRolar escalonar className="flex flex-col gap-6">
              {ARTIGOS.slice(0, 1).map((a) => (
                <CardDeArtigo key={a.titulo} {...a} />
              ))}
              <GradeDeCards colunas={{ base: 1, md: 2 }}>
                {ARTIGOS.slice(1).map((a) => (
                  <CardDeArtigo key={a.titulo} {...a} formato="horizontal" />
                ))}
              </GradeDeCards>
            </SurgirAoRolar>
          </div>
        </section>

        {/* Empresas atendidas */}
        <section id="empresas-atendidas" aria-labelledby="empresas-titulo" className="border-t px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-10">
            <CabecalhoDeSecao id="empresas-titulo" selo="Clientes atendidos" titulo="Empresas Atendidas">
              <p className="text-body leading-relaxed text-muted-foreground sm:text-body-lg">
                Projetos, diagnósticos e ecossistemas construídos em parceria com grandes marcas e lideranças de mercado para gerar impacto sustentável.
              </p>
            </CabecalhoDeSecao>
            {/* Os logos originais têm cores e partes brancas (somem no fundo claro): viram silhuetas cinza, como na página de HTML. */}
            <FaixaDeLogos rotulo="Empresas atendidas" logos={LOGOS} colorirAoPassar={false} silhueta />
          </div>
        </section>
      </main>
    </CascaDoSite>
  );
}
