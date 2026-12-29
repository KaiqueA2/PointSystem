import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import TrainingApp from "../App";
import ProfessorDashboard from "./ProfessorDashboard";
import StudentDashboard from "./StudentDashboard";
import { redirectPathForRole } from "./roleRoute";
import "../platform/platform.css";

function Landing({ onLogin }) {
  return (
    <main className="platform-shell">
      <section className="platform-hero" aria-labelledby="landing-title">
        <span className="platform-kicker">A2 / INDUSTRIAL VISION</span>
        <h1 id="landing-title">Treinamento Hikrobot</h1>
        <p>
          Plataforma de formação para visão industrial, VisionMaster e SCMVS.
        </p>
        <button type="button" onClick={onLogin}>
          Entrar
        </button>
      </section>
    </main>
  );
}

function Login({ onBack }) {
  const { signIn, error } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    setShake(false);
    const result = await signIn(username, password);
    setBusy(false);
    if (result.error) {
      setShake(true);
      setMessage("Usuário ou senha inválidos. Tente novamente.");
    }
  };
  return (
    <main className="platform-shell">
      <form
        className={`auth-card${shake ? " auth-card--shake" : ""}`}
        onSubmit={submit}
        aria-labelledby="login-title"
        aria-busy={busy}
      >
        <button type="button" className="platform-back" onClick={onBack}>
          ← Voltar
        </button>
        <span className="platform-kicker">A2 / ACESSO</span>
        <h1 id="login-title">Entrar</h1>
        <p className="platform-form-hint">
          Acesse com o usuário fornecido pelo professor.
        </p>
        {(error || message) && (
          <p className="platform-error" role="alert">
            {message || error}
          </p>
        )}
        <label>
          Usuário
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
            autoComplete="username"
            maxLength={320}
          />
        </label>
        <label>
          Senha
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
          />
        </label>
        <button type="submit" disabled={busy} aria-busy={busy}>
          {busy ? "Entrando…" : "Entrar"}
        </button>
        <p className="platform-form-hint">
          Sem acesso? Solicite ao professor a criação ou redefinição da conta.
        </p>
      </form>
    </main>
  );
}

function ChangePassword() {
  const { changePassword, signOut } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (newPassword.length < 12 || newPassword !== confirmation) {
      setMessage(
        newPassword.length < 12
          ? "A nova senha deve ter ao menos 12 caracteres."
          : "A confirmação não corresponde à nova senha.",
      );
      return;
    }
    setBusy(true);
    setMessage("");
    const result = await changePassword(currentPassword, newPassword);
    setBusy(false);
    if (result.error) {
      setMessage(result.error.message || "Não foi possível alterar a senha.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmation("");
  };

  return (
    <main className="platform-shell">
      <form className="auth-card" onSubmit={submit} aria-busy={busy}>
        <span className="platform-kicker">A2 / PRIMEIRO ACESSO</span>
        <h1>Altere sua senha</h1>
        <p className="platform-form-hint">
          Para continuar, substitua a senha inicial por uma senha pessoal.
        </p>
        {message && <p className="platform-error" role="alert">{message}</p>}
        <label>
          Senha atual
          <input
            type="password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        <label>
          Nova senha
          <input
            type="password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            autoComplete="new-password"
            minLength={12}
            required
          />
        </label>
        <label>
          Confirmar nova senha
          <input
            type="password"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            autoComplete="new-password"
            minLength={12}
            required
          />
        </label>
        <button type="submit" disabled={busy} aria-busy={busy}>
          {busy ? "Salvando…" : "Salvar nova senha"}
        </button>
        <button type="button" className="platform-secondary" onClick={signOut}>
          Sair
        </button>
      </form>
    </main>
  );
}

function RoleHome({ role, onTraining, onLogout }) {
  const isProfessor = role === "professor";
  return (
    <main className="platform-shell">
      <section className="platform-card">
        <span className="platform-kicker">
          A2 / {isProfessor ? "PROFESSOR" : "ALUNO"}
        </span>
        <h1>{isProfessor ? "Área do professor" : "Área do aluno"}</h1>
        <p>
          {isProfessor
            ? "Acompanhe alunos, progresso, notas e dificuldades técnicas."
            : "Acesse treinamento e acompanhe seu próprio progresso."}
        </p>
        <div className="platform-actions">
          <button type="button" onClick={onTraining}>
            {isProfessor ? "Abrir dashboard" : "Abrir treinamento"}
          </button>
          <button
            type="button"
            className="platform-secondary"
            onClick={onLogout}
          >
            Sair
          </button>
        </div>
      </section>
    </main>
  );
}

export default function PlatformApp() {
  const { user, role, loading, signOut } = useAuth();
  const [path, setPath] = useState(window.location.pathname);
  const navigate = (nextPath) => {
    window.history.pushState({}, "", nextPath);
    setPath(nextPath);
  };
  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  const roleRedirect = redirectPathForRole(path, role);
  useEffect(() => {
    if (!roleRedirect) return;
    window.history.replaceState({}, "", roleRedirect);
    setPath(roleRedirect);
  }, [roleRedirect]);
  if (loading)
    return (
      <main className="platform-shell" aria-busy="true">
        <p role="status" aria-live="polite">Carregando sessão…</p>
      </main>
    );
  if (roleRedirect)
    return (
      <main className="platform-shell" aria-busy="true">
        <p role="status" aria-live="polite">Abrindo sua área…</p>
      </main>
    );
  if (!user) {
    return <Login onBack={() => navigate("/")} />;
  }
  if (user.must_change_password) return <ChangePassword />;
  if (!role)
    return (
      <main className="platform-shell">
        <section className="platform-card">
          <h1>Acesso não autorizado</h1>
          <p>
            Perfil autenticado não encontrado. Solicite associação a um perfil.
          </p>
          <button type="button" onClick={signOut}>
            Sair
          </button>
        </section>
      </main>
    );
  if (path === "/treinamento" && role === "aluno") return <TrainingApp />;
  if (path === "/aluno" && role === "aluno")
    return (
      <StudentDashboard
        onTraining={(slide) => {
          if (slide) window.location.hash = `slide-${slide}`;
          navigate("/treinamento");
        }}
        onLogout={signOut}
      />
    );
  if (path === "/professor" && role === "professor")
    return <ProfessorDashboard onLogout={signOut} />;
  if (
    (path === "/professor" && role !== "professor") ||
    (path === "/aluno" && role !== "aluno")
  )
    return (
      <main className="platform-shell">
        <section className="platform-card">
          <h1>Acesso restrito</h1>
          <p>Esta área não pertence ao seu perfil.</p>
          <button type="button" onClick={() => navigate(`/${role}`)}>
            Voltar
          </button>
        </section>
      </main>
    );
  if (path === "/treinamento" && role !== "aluno")
    return (
      <main className="platform-shell">
        <section className="platform-card">
          <h1>Acesso restrito</h1>
          <p>Treinamento está disponível para alunos.</p>
          <button type="button" onClick={() => navigate(`/${role}`)}>
            Voltar
          </button>
        </section>
      </main>
    );
  return (
    <RoleHome
      role={role}
      onTraining={() =>
        navigate(role === "professor" ? "/professor" : "/aluno")
      }
      onLogout={signOut}
    />
  );
}
