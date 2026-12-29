import { useMemo, useState } from "react";
import { api } from "../lib/api";

const emptyForm = {
  displayName: "",
  username: "",
  email: "",
  classId: "",
};

function listManagedStudents(members, classes) {
  const classNames = new Map(classes.map((item) => [item.id, item.name]));
  const students = new Map();
  for (const member of members) {
    const current = students.get(member.student_id) || {
      id: member.student_id,
      profile: member.profiles,
      classNames: new Set(),
    };
    const className = classNames.get(member.class_id);
    if (className) current.classNames.add(className);
    students.set(member.student_id, current);
  }
  return [...students.values()].sort((left, right) =>
    String(left.profile.display_name || left.profile.username).localeCompare(
      String(right.profile.display_name || right.profile.username),
      "pt-BR",
    ),
  );
}

export default function StudentManagement({ members, classes, courseId, onRefresh }) {
  const [form, setForm] = useState(emptyForm);
  const [className, setClassName] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [credentials, setCredentials] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const students = useMemo(
    () => listManagedStudents(members, classes),
    [members, classes],
  );
  const filtered = students.filter((student) => {
    const profile = student.profile;
    const searchable = [
      profile.display_name,
      profile.username,
      profile.email,
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase();
    return searchable.includes(search.toLocaleLowerCase());
  });

  const refresh = async (successMessage) => {
    try {
      await onRefresh();
    } catch (reason) {
      setMessage("");
      setError(
        `A alteração foi salva, mas a lista não pôde ser atualizada: ${
          reason.message || "falha ao carregar os dados."
        }`,
      );
      return;
    }
    setMessage(successMessage);
  };

  const createStudent = async (event) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setMessage("");
    setCredentials(null);
    try {
      const result = await api("/admin/users", {
        method: "POST",
        body: JSON.stringify({
          displayName: form.displayName,
          username: form.username,
          email: form.email || null,
          classId: form.classId,
        }),
      });
      setCredentials({
        username: result.user.username,
        password: result.initialPassword,
      });
      setForm(emptyForm);
      await refresh("Aluno criado e associado à turma.");
    } catch (reason) {
      setError(reason.message || "Não foi possível cadastrar o aluno.");
    } finally {
      setBusy(false);
    }
  };

  const createClass = async (event) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = await api("/admin/classes", {
        method: "POST",
        body: JSON.stringify({ courseId, name: className }),
      });
      setClassName("");
      setForm((current) => ({ ...current, classId: result.class.id }));
      await refresh("Turma criada. Agora você pode cadastrar alunos.");
    } catch (reason) {
      setError(reason.message || "Não foi possível criar a turma.");
    } finally {
      setBusy(false);
    }
  };

  const saveStudent = async (event) => {
    event.preventDefault();
    if (!editing || busy) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const updates = {
        displayName: editing.displayName,
        email: editing.email || null,
      };
      if (editing.username !== editing.originalUsername) {
        updates.username = editing.username;
      }
      await api(`/admin/users/${editing.id}`, {
        method: "PATCH",
        body: JSON.stringify(updates),
      });
      setEditing(null);
      await refresh("Dados do aluno atualizados.");
    } catch (reason) {
      setError(reason.message || "Não foi possível atualizar o aluno.");
    } finally {
      setBusy(false);
    }
  };

  const toggleAccount = async (student) => {
    const active = !student.profile.active;
    const action = active ? "reativar" : "bloquear";
    if (
      busy ||
      !window.confirm(
        `Deseja ${action} a conta de ${student.profile.display_name || student.profile.username}?`,
      )
    ) {
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await api(`/admin/users/${student.id}`, {
        method: "PATCH",
        body: JSON.stringify({ active }),
      });
      await refresh(active ? "Conta reativada." : "Conta bloqueada.");
    } catch (reason) {
      setError(reason.message || `Não foi possível ${action} a conta.`);
    } finally {
      setBusy(false);
    }
  };

  const resetPassword = async (student) => {
    if (
      busy ||
      !window.confirm(
        `Redefinir a senha de ${student.profile.display_name || student.profile.username}? As sessões atuais serão encerradas.`,
      )
    ) {
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    setCredentials(null);
    try {
      const result = await api(
        `/admin/users/${student.id}/reset-password`,
        { method: "POST" },
      );
      setCredentials({
        username: result.user.username,
        password: result.initialPassword,
      });
      await refresh("Senha inicial redefinida. O aluno deverá alterá-la ao entrar.");
    } catch (reason) {
      setError(reason.message || "Não foi possível redefinir a senha.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      className="dashboard-panel dashboard-panel-pad student-management"
      aria-labelledby="student-management-title"
    >
      <div className="student-management__heading">
        <div>
          <span className="platform-kicker">CONTAS E ACESSO</span>
          <h2 id="student-management-title">Gerenciamento de alunos</h2>
        </div>
        <span className="dashboard-muted">{students.length} aluno(s)</span>
      </div>

      {error && <p className="platform-error" role="alert">{error}</p>}
      {message && <p className="platform-message--notice" role="status">{message}</p>}
      {credentials && (
        <div className="student-credentials" role="status" aria-live="polite">
          <div>
            <strong>Senha inicial — exiba-a agora e guarde-a com segurança.</strong>
            <span>Usuário: <code>{credentials.username}</code></span>
            <span>Senha temporária: <code>{credentials.password}</code></span>
          </div>
          <button
            type="button"
            className="platform-secondary"
            onClick={() => setCredentials(null)}
          >
            Fechar e apagar da tela
          </button>
        </div>
      )}

      {!classes.length && (
        <form className="student-create-form" onSubmit={createClass}>
          <h3>Criar a primeira turma</h3>
          <p className="dashboard-muted">
            Os alunos são vinculados a uma turma para manter o gerenciamento no seu escopo.
          </p>
          <label className="student-management__search">
            Nome da turma
            <input
              value={className}
              onChange={(event) => setClassName(event.target.value)}
              maxLength={120}
              required
            />
          </label>
          <button type="submit" disabled={busy} aria-busy={busy}>
            {busy ? "Salvando…" : "Criar turma"}
          </button>
        </form>
      )}

      <form className="student-create-form" onSubmit={createStudent}>
        <h3>Cadastrar aluno</h3>
        <div className="student-form-grid">
          <label>
            Nome completo
            <input
              value={form.displayName}
              onChange={(event) =>
                setForm({ ...form, displayName: event.target.value })
              }
              autoComplete="name"
              maxLength={200}
              required
            />
          </label>
          <label>
            Nome de usuário
            <input
              value={form.username}
              onChange={(event) =>
                setForm({ ...form, username: event.target.value })
              }
              autoComplete="off"
              minLength={3}
              maxLength={32}
              pattern="[A-Za-z0-9](?:[A-Za-z0-9._]|-){2,31}"
              aria-describedby="student-username-help"
              required
            />
            <small id="student-username-help">
              3–32 caracteres: letras, números, ponto, hífen ou sublinhado.
            </small>
          </label>
          <label>
            E-mail (opcional)
            <input
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              autoComplete="email"
              maxLength={320}
            />
          </label>
          <label>
            Turma
            <select
              value={form.classId}
              onChange={(event) =>
                setForm({ ...form, classId: event.target.value })
              }
              required
              disabled={!classes.length}
            >
              <option value="">Selecione uma turma</option>
              {classes.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </label>
        </div>
        <button type="submit" disabled={busy || !classes.length} aria-busy={busy}>
          {busy ? "Salvando…" : "Criar conta de aluno"}
        </button>
        {!classes.length && (
          <p className="dashboard-muted">
            É necessário ter uma turma vinculada à sua conta para cadastrar alunos.
          </p>
        )}
      </form>

      {editing && (
        <form className="student-edit-form" onSubmit={saveStudent}>
          <h3>Editar {editing.username}</h3>
          <div className="student-form-grid">
            <label>
              Nome completo
              <input
                value={editing.displayName}
                onChange={(event) =>
                  setEditing({ ...editing, displayName: event.target.value })
                }
                maxLength={200}
                required
              />
            </label>
            <label>
              Nome de usuário
              <input
                value={editing.username}
                onChange={(event) =>
                  setEditing({ ...editing, username: event.target.value })
                }
                minLength={
                  editing.username === editing.originalUsername
                    ? undefined
                    : 3
                }
                maxLength={
                  editing.username === editing.originalUsername
                    ? undefined
                    : 32
                }
                pattern={
                  editing.username === editing.originalUsername
                    ? undefined
                    : "[A-Za-z0-9](?:[A-Za-z0-9._]|-){2,31}"
                }
                aria-describedby="student-edit-username-help"
                required
              />
              <small id="student-edit-username-help">
                Username legado é mantido se não for alterado. Um novo username
                deve ter 3–32 letras, números, ponto, hífen ou sublinhado.
              </small>
            </label>
            <label>
              E-mail (opcional)
              <input
                type="email"
                value={editing.email}
                onChange={(event) =>
                  setEditing({ ...editing, email: event.target.value })
                }
                maxLength={320}
              />
            </label>
          </div>
          <div className="student-management__actions">
            <button type="submit" disabled={busy}>Salvar alterações</button>
            <button
              type="button"
              className="platform-secondary"
              disabled={busy}
              onClick={() => setEditing(null)}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      <label className="student-management__search">
        Pesquisar aluno por nome ou usuário
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Nome, usuário ou e-mail"
        />
      </label>
      <div className="student-table-wrap">
        <table>
          <caption className="sr-only">
            Alunos associados às turmas administradas pelo professor
          </caption>
          <thead>
            <tr>
              <th>Aluno</th>
              <th>Usuário</th>
              <th>Turma(s)</th>
              <th>Conta</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((student) => (
              <tr key={student.id}>
                <td>{student.profile.display_name || "Sem nome"}</td>
                <td>{student.profile.username}</td>
                <td>{[...student.classNames].join(", ") || "—"}</td>
                <td>
                  <span className={`status ${student.profile.active ? "status-concluído" : "status-em-andamento"}`}>
                    {student.profile.active ? "Ativa" : "Bloqueada"}
                  </span>
                  {student.profile.force_password_change && (
                    <small className="student-management__pending">
                      Troca inicial pendente
                    </small>
                  )}
                </td>
                <td>
                  <div className="student-management__actions">
                    <button
                      type="button"
                      className="platform-secondary"
                      disabled={busy}
                      onClick={() =>
                        setEditing({
                          id: student.id,
                          displayName: student.profile.display_name || "",
                          username: student.profile.username,
                          originalUsername: student.profile.username,
                          email: student.profile.email || "",
                        })
                      }
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="platform-secondary"
                      disabled={busy}
                      onClick={() => resetPassword(student)}
                    >
                      Redefinir senha
                    </button>
                    <button
                      type="button"
                      className="platform-secondary"
                      disabled={busy}
                      onClick={() => toggleAccount(student)}
                    >
                      {student.profile.active ? "Bloquear" : "Reativar"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan="5">Nenhum aluno corresponde à pesquisa.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
