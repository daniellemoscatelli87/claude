// Peças de todas as páginas do site em React, todas do DS: aviso de cookies (com a medição de acessos), botão do
// WhatsApp e, ao lado dele, o aviso "Tem um projeto?" (AvisoDoWhatsApp, em todas as páginas com o botão desde
// 01/12/2026; antes, só na página inicial). Substituem public/analytics.js e public/whatsapp.js nas páginas já migradas.
import { useEffect, useState } from "react";
import { AvisoCookies, lerEscolhaCookies } from "@/components/ui/aviso-cookies";
import { AvisoDoWhatsApp, BotaoWhatsApp } from "@/components/ui/botao-whatsapp";
import { registrarEvento } from "./site/navegacao";
import { apagarCookiesDeMedicao, instalarEventos, ligarMedicao, medicaoLigada } from "./medicao";

export function AvisoDeCookiesComMedicao({ aoResponder }: { aoResponder?: () => void } = {}) {
  useEffect(() => {
    instalarEventos();
    if (lerEscolhaCookies() === "aceito") ligarMedicao();
  }, []);
  return (
    <AvisoCookies
      onAceitar={() => { ligarMedicao(); aoResponder?.(); }}
      onRecusar={() => {
        aoResponder?.();
        if (medicaoLigada()) {
          apagarCookiesDeMedicao();
          location.reload();
        }
      }}
    />
  );
}

/** Quanto tempo depois da última rolagem o aviso "Tem um projeto?" volta (o mesmo das páginas em HTML). */
export const AVISO_VOLTA_DEPOIS_DE_PARAR_MS = 600;

export function PecasDoSite({ whatsapp = true }: { whatsapp?: boolean }) {
  // Na primeira visita, o aviso "Tem um projeto?" só aparece depois que a pessoa responde ao aviso de cookies, para a
  // faixa de cookies não ficar por cima dele (como nas páginas em HTML). Lido depois de montar (a página é pré-gerada).
  const [respondeuCookies, setRespondeuCookies] = useState(false);
  useEffect(() => { if (lerEscolhaCookies() !== null) setRespondeuCookies(true); }, []);
  // Enquanto a página rola, o aviso some e volta quando a rolagem para (site.css: html[data-aviso-rolando]); o mesmo
  // das páginas em HTML (src/compartilhado/menu.ts).
  useEffect(() => {
    if (!whatsapp) return;
    const raiz = document.documentElement;
    let parou = 0;
    const rolou = () => {
      raiz.setAttribute("data-aviso-rolando", "");
      window.clearTimeout(parou);
      parou = window.setTimeout(() => raiz.removeAttribute("data-aviso-rolando"), AVISO_VOLTA_DEPOIS_DE_PARAR_MS);
    };
    window.addEventListener("scroll", rolou, { passive: true });
    return () => { window.removeEventListener("scroll", rolou); window.clearTimeout(parou); raiz.removeAttribute("data-aviso-rolando"); };
  }, [whatsapp]);
  return (
    <>
      <AvisoDeCookiesComMedicao aoResponder={() => setRespondeuCookies(true)} />
      {whatsapp && (
        <>
          {/* Balão do DS à esquerda do botão (número e mensagem: os padrões do DS); a chave da sessão é a mesma das
              páginas em HTML. */}
          {respondeuCookies && <AvisoDoWhatsApp
            titulo="Tem um projeto?"
            texto="Vamos conversar sobre ele."
            chaveDaSessao="cta-contato-fechado"
            onAcao={() => registrarEvento("clique_aviso_whatsapp")}
          />}
          <BotaoWhatsApp />
        </>
      )}
    </>
  );
}
