// Entrar, definir senha, nova senha e sem acesso: os mesmos fluxos das páginas de HTML, montados com o template de
// login do Design System Dani Moscatelli (MolduraDeConta: logo fora do card, etiqueta, título e frase centralizados) e
// os componentes dele (Label, Input, PasswordInput, PasswordConfirm, Checkbox, Button, Alert).
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordConfirm, PasswordInput, type PasswordRule } from "@/components/ui/password-field";
import { MolduraDeConta } from "@/components/ui/moldura-de-conta";
import { LockKeyhole, LogIn } from "lucide-react";
import { armazenamento, registrar, sb } from "@/lib/supabase";
import { CHAVE_SESSAO } from "@/lib/armazenamento";
import { useSessao } from "@/casca/sessao";
import { Mensagem, type Aviso } from "./comum";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TEXTOS_SENHA = { mostrar: "Mostrar senha", ocultar: "Ocultar senha" };
/** A regra de hoje para a senha da administradora: 8 caracteres ou mais. */
export const REGRAS_DA_SENHA: PasswordRule[] = [{ id: "tamanho", label: "8 caracteres ou mais", test: (v) => v.length >= 8 }];

export function mensagemDeErro(m: string) {
  if (/rate limit/i.test(m)) return "Muitos e-mails pedidos em pouco tempo. Aguarde alguns minutos e tente novamente.";
  if (/invalid login credentials/i.test(m)) return "E-mail ou senha incorretos. Confira os dados e tente novamente.";
  return "Não foi possível concluir: " + m;
}

function Moldura({ titulo, descricao, children }: { titulo: string; descricao: React.ReactNode; children: React.ReactNode }) {
  return (
    <MolduraDeConta selo="Área restrita" titulo={titulo} descricao={descricao}>
      {children}
    </MolduraDeConta>
  );
}

function Enviar({ ocupado, rotulo, rotuloOcupado, icone }: { ocupado: boolean; rotulo: string; rotuloOcupado: string; icone?: React.ReactNode }) {
  return (
    // Carregando do DS (28/11/2026): na cor do botão, a 80%, com o giro e o texto de ocupado; sem clique enquanto envia.
    <Button type="submit" size="lg" className="w-full" carregando={ocupado} textoCarregando={rotuloOcupado}>
      {icone}
      {rotulo}
    </Button>
  );
}

function Lembrar({ id, marcado, mudar }: { id: string; marcado: boolean; mudar: (v: boolean) => void }) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} checked={marcado} onCheckedChange={(v) => mudar(v === true)} />
      <Label htmlFor={id}>Permanecer conectado</Label>
    </div>
  );
}

export function Entrar({ emailInicial, aoEsquecer }: { emailInicial: string; aoEsquecer: (email: string) => void }) {
  const [email, setEmail] = React.useState(emailInicial);
  const [senha, setSenha] = React.useState("");
  const [lembrar, setLembrar] = React.useState(true);
  const [ocupado, setOcupado] = React.useState(false);
  const [aviso, setAviso] = React.useState<Aviso>(null);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const em = email.trim().toLowerCase();
    if (!EMAIL.test(em) || !senha) return setAviso({ tom: "erro", titulo: "Não foi possível entrar", texto: "Informe o e-mail e a senha." });
    setAviso(null);
    armazenamento.definirLembrar(lembrar);
    setOcupado(true);
    const { error } = await sb.auth.signInWithPassword({ email: em, password: senha });
    setOcupado(false);
    if (error) setAviso({ tom: "erro", texto: mensagemDeErro(error.message) });
    else void registrar("Entrou na área restrita");
  }

  return (
    <Moldura titulo="Entrar" descricao="Acesse sua conta para continuar na plataforma.">
      <form onSubmit={enviar} noValidate className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="entrar-email">E-mail</Label>
          <Input id="entrar-email" type="email" autoComplete="username" required placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        {/* Template de login do DS: "Esqueci minha senha" (link com o cadeado) logo abaixo do campo de senha. */}
        <div className="grid justify-items-start gap-1">
          <PasswordInput id="entrar-senha" label="Senha" autoComplete="current-password" required value={senha} onValueChange={setSenha} textos={TEXTOS_SENHA} className="w-full" />
          <Button type="button" variant="link" size="sm" className="h-auto gap-2 whitespace-normal px-0 text-left has-[>svg]:px-0" onClick={() => aoEsquecer(email)}>
            <LockKeyhole aria-hidden="true" />
            Esqueci minha senha ou ainda não tenho senha
          </Button>
        </div>
        <Lembrar id="entrar-lembrar" marcado={lembrar} mudar={setLembrar} />
        <Enviar ocupado={ocupado} rotulo="Entrar" rotuloOcupado="Entrando…" icone={<LogIn aria-hidden="true" />} />
        <Mensagem aviso={aviso} />
      </form>
    </Moldura>
  );
}

export function DefinirSenha({ emailInicial, aoVoltar }: { emailInicial: string; aoVoltar: () => void }) {
  const [email, setEmail] = React.useState(emailInicial);
  const [ocupado, setOcupado] = React.useState(false);
  const [aviso, setAviso] = React.useState<Aviso>(null);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const em = email.trim().toLowerCase();
    if (!EMAIL.test(em)) return setAviso({ tom: "erro", titulo: "E-mail inválido", texto: "Informe um e-mail válido." });
    setOcupado(true);
    const { error } = await sb.auth.resetPasswordForEmail(em, { redirectTo: location.origin + "/admin/" });
    setOcupado(false);
    if (error) return setAviso({ tom: "erro", texto: mensagemDeErro(error.message) });
    setAviso({ tom: "sucesso", titulo: "Pedido recebido", texto: "Se este e-mail tiver acesso, enviamos um link para redefinir a senha. Abra o link neste mesmo navegador." });
  }

  return (
    <Moldura titulo="Definir senha" descricao="Enviaremos um link para o e-mail de administrador. Ao abrir o link, você cria uma nova senha.">
      <form onSubmit={enviar} noValidate className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="definir-email">E-mail</Label>
          <Input id="definir-email" type="email" autoComplete="username" required placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <Enviar ocupado={ocupado} rotulo="Enviar link" rotuloOcupado="Enviando…" />
        <Mensagem aviso={aviso} />
        <Button type="button" variant="link" onClick={aoVoltar}>
          Voltar para o login
        </Button>
      </form>
    </Moldura>
  );
}

export function NovaSenha() {
  const { concluirNovaSenha } = useSessao();
  const [senha, setSenha] = React.useState("");
  const [confirmacao, setConfirmacao] = React.useState("");
  const [lembrar, setLembrar] = React.useState(true);
  const [ocupado, setOcupado] = React.useState(false);
  const [aviso, setAviso] = React.useState<Aviso>(null);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (senha.length < 8) return setAviso({ tom: "erro", titulo: "Senha curta", texto: "Use pelo menos 8 caracteres." });
    if (senha !== confirmacao) return setAviso({ tom: "erro", titulo: "As senhas não são iguais", texto: "Digite a mesma senha nos dois campos." });
    setOcupado(true);
    const { error } = await sb.auth.updateUser({ password: senha });
    setOcupado(false);
    if (error) return setAviso({ tom: "erro", texto: mensagemDeErro(error.message) });
    // Regrava a sessão no armazenamento escolhido em "Permanecer conectado".
    armazenamento.definirLembrar(lembrar);
    const { data } = await sb.auth.getSession();
    if (data.session) armazenamento.setItem(CHAVE_SESSAO, JSON.stringify(data.session));
    await concluirNovaSenha();
  }

  return (
    <Moldura titulo="Nova senha" descricao="Crie uma senha com pelo menos 8 caracteres.">
      <form onSubmit={enviar} noValidate className="grid gap-4">
        <PasswordConfirm senha={senha} confirmacao={confirmacao} onSenhaChange={setSenha} onConfirmacaoChange={setConfirmacao} regras={REGRAS_DA_SENHA} textos={{ senha: "Nova senha", confirmar: "Confirme a nova senha" }} />
        <Lembrar id="nova-lembrar" marcado={lembrar} mudar={setLembrar} />
        <Enviar ocupado={ocupado} rotulo="Salvar senha e entrar" rotuloOcupado="Salvando…" />
        <Mensagem aviso={aviso} />
      </form>
    </Moldura>
  );
}

export function SemAcesso() {
  const { perfil, sair } = useSessao();
  return (
    <Moldura titulo="Sem acesso" descricao={<>O e-mail <strong>{perfil.email}</strong> não tem permissão para ver esta área.</>}>
      <Button type="button" variant="outline" onClick={() => void sair()}>
        Sair
      </Button>
    </Moldura>
  );
}
