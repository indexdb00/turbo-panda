"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight, Eye, EyeOff, LockKeyhole, ShieldCheck,
  Server, Zap, CheckCircle2
} from "lucide-react";
import { PandaMark } from "./panda-mark";

export function AuthForm({ mode }: { mode: "login" | "register" | "reset" }) {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setDone("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const endpoint = mode === "reset"
        ? "/api/auth/reset"
        : "/api/auth/" + (mode === "register" ? "register" : "login");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível concluir.");

      if (mode === "reset") {
        setDone("Se o e-mail estiver cadastrado, você receberá as instruções.");
      } else if (result.needsEmailConfirmation) {
        setDone("Cadastro recebido! Confirme seu e-mail para ativar o acesso e depois entre na plataforma.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro inesperado.");
    } finally {
      setBusy(false);
    }
  }

  const isRegister = mode === "register";
  const title = mode === "login" ? "Bom ter você de volta."
    : isRegister ? "Sua infraestrutura começa aqui."
    : "Recupere seu acesso.";
  const description = mode === "login"
    ? "Entre na sua conta e continue de onde parou."
    : isRegister
      ? "Crie sua conta e tenha seus serviços em um só painel."
      : "Informe seu e-mail para receber as instruções de recuperação.";

  return (
    <main className={`authPage ${isRegister ? "authPage--register" : ""}`}>
      <div className="authBackdrop authBackdrop--one" />
      <div className="authBackdrop authBackdrop--two" />

      <div className="authLayout">
        <section className="authShowcase">
          <Link href="/" className="authBrand">
            <PandaMark size={43} />
            <span>TURBO <b>PANDA</b><small>INFRASTRUCTURE, SIMPLIFIED.</small></span>
          </Link>

          <div className="authShowcaseContent">
            <span className="authEyebrow"><i /> PAINEL UNIFICADO DE INFRAESTRUTURA</span>
            <h1>Menos complexidade.<br /><span>Mais controle.</span></h1>
            <p>Gerencie hospedagem, servidores e ferramentas em uma experiência simples, segura e centralizada.</p>
            <div className="authFeatureList">
              <div><span><Server size={17} /></span><p><b>Seus serviços em um só lugar</b><small>Organização clara para toda sua infraestrutura.</small></p></div>
              <div><span><Zap size={17} /></span><p><b>Ative e acompanhe</b><small>Acompanhe seus recursos pelo painel.</small></p></div>
              <div><span><ShieldCheck size={17} /></span><p><b>Acesso protegido</b><small>Seus dados e sua conta com cuidado.</small></p></div>
            </div>
          </div>

          <div className="authShowcaseFoot"><span>BUILT FOR WHAT'S NEXT</span><span>© TURBO PANDA</span></div>
        </section>

        <section className="authFormSide">
          <div className="authMobileBrand">
            <Link href="/" className="authBrand">
              <PandaMark size={36} />
              <span>TURBO <b>PANDA</b><small>INFRASTRUCTURE, SIMPLIFIED.</small></span>
            </Link>
          </div>

          <div className="authCard">
            <div className="authCardTop">
              <div className="authIcon"><LockKeyhole size={19} /></div>
              <span className="authStep">{isRegister ? "01 / CRIAR CONTA" : mode === "login" ? "ACESSO À CONTA" : "RECUPERAÇÃO"}</span>
            </div>
            <h2>{title}</h2>
            <p className="authIntro">{description}</p>

            <form onSubmit={submit} className="authFields">
              {isRegister && (
                <label>Nome completo
                  <input name="name" autoComplete="name" required placeholder="Como podemos te chamar?" />
                </label>
              )}
              <label>E-mail
                <input name="email" type="email" autoComplete="email" required placeholder="voce@exemplo.com" />
              </label>
              {mode !== "reset" && (
                <label>Senha
                  <div className="passwordField">
                    <input name="password" type={show ? "text" : "password"} minLength={8}
                      autoComplete={mode === "login" ? "current-password" : "new-password"}
                      required placeholder="Mínimo de 8 caracteres" />
                    <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Ocultar senha" : "Mostrar senha"}>
                      {show ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                  {isRegister && <small className="authFieldHint">Use pelo menos 8 caracteres.</small>}
                </label>
              )}

              {error && <div className="formError" role="alert">{error}</div>}
              {done && <div className="formSuccess" role="status"><CheckCircle2 size={17} />{done}</div>}

              <button className="primaryBtn" disabled={busy}>
                {busy ? "Aguarde..." : mode === "login" ? "Entrar na plataforma" : isRegister ? "Criar minha conta" : "Enviar instruções"}
                <ArrowRight size={17} />
              </button>
            </form>

            <div className="authLinks">
              {mode === "login" ? (
                <>
                  <Link href="/forgot-password">Esqueci minha senha</Link>
                  <span>Não tem conta? <Link href="/register">Criar conta</Link></span>
                </>
              ) : (
                <span>Já tem uma conta? <Link href="/login">Entrar</Link></span>
              )}
            </div>
            <div className="authSecure"><ShieldCheck size={14} /> Conexão protegida <i /> Seus dados tratados com segurança</div>
          </div>
          <Link href="/" className="backHome">← Voltar para a Turbo Panda</Link>
        </section>
      </div>
    </main>
  );
}
