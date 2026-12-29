import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { calculateQuizAverage, trainingData } from "../data/trainingData";
import StudentManagement from "./StudentManagement";
import "./dashboard.css";

const parts = [
  [1, 4, "Introdução"],
  [5, 14, "VisionMaster"],
  [15, 23, "SCMVS"],
  [24, 28, "Integração e aplicação"],
];
const date = (value) =>
  value
    ? new Date(value).toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : "—";

function studentStats(studentId, data, slideCount) {
  const progress = data.progress.filter(
    (item) => item.student_id === studentId,
  );
  const attempts = data.attempts.filter(
    (item) => item.student_id === studentId,
  );
  const average = calculateQuizAverage(attempts);
  const completed = progress.filter((item) => item.study_gate_completed).length;
  const lastActivity = progress
    .map((item) => item.last_activity_at)
    .filter(Boolean)
    .sort()
    .at(-1);
  return {
    progress,
    attempts,
    average,
    percent: slideCount ? Math.round((completed / slideCount) * 100) : 0,
    lastActivity,
    status:
      slideCount > 0 && completed === slideCount
        ? "Concluído"
        : completed
          ? "Em andamento"
          : "Não iniciado",
  };
}

export default function ProfessorDashboard({ onLogout }) {
  const { user } = useAuth();
  const [certificateMessage, setCertificateMessage] = useState("");
  const [data, setData] = useState(null);
  const [course, setCourse] = useState(null);
  const [courseId, setCourseId] = useState(null);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("activity");
  const [error, setError] = useState("");

  // Keep filter state separate: class selects classes, status select filters progress.

  useEffect(() => {
    let active = true;
    trainingData
      .getCourse("hikrobot-a2")
      .then((nextCourse) => {
        if (!active) return;
        setCourse(nextCourse);
        setCourseId(nextCourse.id);
        return trainingData.getProfessorDashboard(user.id, nextCourse.id);
      })
      .then((dashboard) => {
        if (active && dashboard) setData(dashboard);
      })
      .catch(
        (reason) =>
          active && setError(reason.message || "Falha ao carregar dashboard."),
      );
    return () => {
      active = false;
    };
  }, [user.id]);

  const rows = useMemo(
    () =>
      (data?.members || [])
        .map((member) => {
          const profile = member.profiles;
          return {
            ...member,
            profile,
            stats: studentStats(member.student_id, data, course?.slide_count),
          };
        })
        .filter((row) => {
          const text =
            `${row.profile.display_name || ""} ${row.profile.username || ""} ${row.profile.email || ""}`.toLowerCase();
          return (
            text.includes(query.toLowerCase()) &&
            (classFilter === "all" || row.class_id === classFilter) &&
            (statusFilter === "all" || row.stats.status === statusFilter)
          );
        })
        .sort((a, b) =>
          sort === "progress"
            ? b.stats.percent - a.stats.percent
            : sort === "score"
              ? b.stats.average - a.stats.average
              : String(b.stats.lastActivity || "").localeCompare(
                  String(a.stats.lastActivity || ""),
                ),
        ),
    [data, course, query, classFilter, statusFilter, sort],
  );

  const allRows = useMemo(
    () =>
      (data?.members || []).map((member) => ({
        ...member,
        stats: studentStats(member.student_id, data, course?.slide_count),
      })),
    [data, course],
  );
  const attention = allRows.filter(
    (row) =>
      row.stats.percent < 50 ||
      (row.stats.attempts.length > 0 && row.stats.average < 70),
  ).length;
  const averageProgress = allRows.length
    ? Math.round(
        allRows.reduce((sum, row) => sum + row.stats.percent, 0) /
          allRows.length,
      )
    : 0;
  const averageScore = allRows.length
    ? Math.round(
        allRows.reduce((sum, row) => sum + row.stats.average, 0) /
          allRows.length,
      )
    : 0;

  if (error)
    return (
      <main className="platform-shell">
        <section className="platform-card">
          <h1>Falha no dashboard</h1>
          <p>{error}</p>
          <button type="button" onClick={onLogout}>
            Sair
          </button>
        </section>
      </main>
    );
  if (!data || !courseId)
    return (
      <main className="platform-shell" aria-busy="true">
        <p role="status" aria-live="polite">Carregando dados dos alunos…</p>
      </main>
    );
  const detail = selected && allRows.find((row) => row.student_id === selected);
  const downloadCertificate = (certificateId) => {
    setCertificateMessage("");
    window.open(
      `/api/certificates/${certificateId}/download`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <span className="platform-kicker">A2 / PROFESSOR</span>
          <h1>Visão da turma</h1>
          <p>{course?.title || "Curso Hikrobot A2"} · acompanhe progresso, avaliações e necessidades de apoio.</p>
        </div>
        <button type="button" className="platform-secondary" onClick={onLogout}>
          Sair
        </button>
      </header>
      <section className="teacher-overview" aria-labelledby="teacher-overview-title">
        <div>
          <span className="platform-kicker">LEITURA RÁPIDA</span>
          <h2 id="teacher-overview-title">O que precisa de atenção agora?</h2>
          <p>{attention ? `${attention} aluno(s) têm progresso abaixo de 50% ou média de quizzes abaixo de 70%.` : "Nenhum aluno atende aos critérios atuais de atenção."}</p>
        </div>
        <strong>{allRows.length ? `${Math.round((allRows.length - attention) / allRows.length * 100)}%` : "—"}<small>sem alerta</small></strong>
      </section>
      <section className="metric-grid">
        <Metric label="Alunos matriculados" value={allRows.length} />
        <Metric label="Conclusão média" value={`${averageProgress}%`} />
        <Metric label="Nota média" value={`${averageScore}%`} />
        <Metric label="Precisam atenção" value={attention} alert />
      </section>
      <section className="dashboard-panel teacher-student-panel" aria-labelledby="students-title">
        <div className="panel-heading">
          <div>
            <span className="platform-kicker">ACOMPANHAMENTO</span>
            <h2 id="students-title">Alunos</h2>
          </div>
          <span className="dashboard-muted">{rows.length} de {allRows.length} exibido(s)</span>
        </div>
        <div className="dashboard-toolbar">
          <input
            aria-label="Buscar aluno"
            placeholder="Buscar nome ou e-mail"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <label>
            <span className="sr-only">Filtrar por parte</span>
            <select
              value={classFilter}
              onChange={(event) => setClassFilter(event.target.value)}
            >
              <option value="all">Todas as turmas</option>
              {data.classes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Filtrar por status</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">Todos status</option>
              <option>Não iniciado</option>
              <option>Em andamento</option>
              <option>Concluído</option>
            </select>
          </label>
          <label>
            <span className="sr-only">Ordenar alunos</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="activity">Mais recentes</option>
              <option value="progress">Maior progresso</option>
              <option value="score">Maior nota</option>
            </select>
          </label>
        </div>
        {rows.length ? (
          <div className="student-table-wrap">
            <table>
              <caption className="sr-only">Lista de alunos e indicadores de acompanhamento</caption>
              <thead>
                <tr>
                  <th>Aluno</th>
                  <th>Turma</th>
                  <th>Progresso</th>
                  <th>Nota média</th>
                  <th>Última atividade</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={`${row.class_id}-${row.student_id}`}
                    tabIndex="0"
                    onClick={() => setSelected(row.student_id)}
                    onKeyDown={(event) =>
                      event.key === "Enter" && setSelected(row.student_id)
                    }
                  >
                    <td>
                      <strong>{row.profile.display_name || "Sem nome"}</strong>
                      <small>@{row.profile.username}</small>
                      {row.profile.email && <small>{row.profile.email}</small>}
                    </td>
                    <td>
                      {data.classes.find((item) => item.id === row.class_id)
                        ?.name || "—"}
                    </td>
                    <td>
                      <b>{row.stats.percent}%</b>
                      <span className="mini-progress">
                        <i style={{ width: `${row.stats.percent}%` }} />
                      </span>
                    </td>
                    <td>{Math.round(row.stats.average)}%</td>
                    <td>{date(row.stats.lastActivity)}</td>
                    <td>
                      <span
                        className={`status status-${row.stats.status.replaceAll(" ", "-").toLowerCase()}`}
                      >
                        {row.stats.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-state">Nenhum aluno corresponde aos filtros. Ajuste busca ou filtros.</p>
        )}
      </section>
      <section className="teacher-insights" aria-labelledby="insights-title">
        <div className="dashboard-panel dashboard-panel-pad">
          <div className="panel-heading">
            <div>
              <span className="platform-kicker">SINAL PEDAGÓGICO</span>
              <h2 id="insights-title">Temas com mais erros</h2>
            </div>
          </div>
          <ThemeSummary data={data} />
        </div>
        <div className="dashboard-panel dashboard-panel-pad">
          <span className="platform-kicker">TURMAS</span>
          <h2>Progresso por turma</h2>
          <ClassSummary classes={data.classes} rows={allRows} />
        </div>
      </section>
      <StudentManagement
        members={data.members}
        classes={data.classes}
        courseId={courseId}
        onRefresh={async () => {
          const refreshed = await trainingData.getProfessorDashboard(
            user.id,
            courseId,
          );
          setData(refreshed);
        }}
      />
      {detail && (
        <StudentDetail
          row={detail}
          data={data}
          onClose={() => setSelected(null)}
          onDownloadCertificate={downloadCertificate}
          certificateMessage={certificateMessage}
        />
      )}
    </main>
  );
}

function ThemeSummary({ data }) {
  const themes = data.answers
    .filter((answer) => !answer.is_correct)
    .map((answer) => data.questions.find((question) => question.id === answer.question_id))
    .filter(Boolean)
    .reduce((result, question) => {
      const key = question.technical_theme || "Sem tema";
      result[key] = (result[key] || 0) + 1;
      return result;
    }, {});
  const entries = Object.entries(themes).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return entries.length ? <ul className="insight-list">{entries.map(([theme, count]) => <li key={theme}><span>{theme}</span><b>{count} erro(s)</b></li>)}</ul> : <p className="dashboard-muted">Ainda não há respostas incorretas registradas.</p>;
}

function ClassSummary({ classes, rows }) {
  return classes.length ? <ul className="insight-list">{classes.map((item) => { const members = rows.filter((row) => row.class_id === item.id); const progress = members.length ? Math.round(members.reduce((sum, row) => sum + row.stats.percent, 0) / members.length) : 0; return <li key={item.id}><span>{item.name}</span><b>{progress}% · {members.length} aluno(s)</b></li>; })}</ul> : <p className="dashboard-muted">Nenhuma turma encontrada.</p>;
}

function Metric({ label, value, alert }) {
  return (
    <article
      className={`metric-card${alert && value > 0 ? " metric-alert" : ""}`}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function StudentDetail({
  row,
  data,
  onClose,
  onDownloadCertificate,
  certificateMessage,
}) {
  const wrong = data.answers
    .filter(
      (answer) =>
        data.attempts.some(
          (attempt) =>
            attempt.id === answer.attempt_id &&
            attempt.student_id === row.student_id,
        ) && !answer.is_correct,
    )
    .map((answer) =>
      data.questions.find((question) => question.id === answer.question_id),
    )
    .filter(Boolean);
  const themes = wrong.reduce((map, question) => {
    const key = question.technical_theme || "Sem tema";
    map[key] = (map[key] || 0) + 1;
    return map;
  }, {});
  const certificate = data.certificates.find(
    (item) => item.student_id === row.student_id,
  );
  return (
    <div className="detail-overlay" role="dialog" aria-modal="true" aria-labelledby="student-detail-title">
      <article className="detail-card">
        <button type="button" className="close-button" onClick={onClose} aria-label="Fechar detalhes do aluno">
          ×
        </button>
        <span className="platform-kicker">PERFIL DO ALUNO</span>
        <h2 id="student-detail-title">{row.profile.display_name || "Sem nome"}</h2>
        <p>
          @{row.profile.username}
          {row.profile.email ? ` · ${row.profile.email}` : ""} · Matrícula:{" "}
          {row.student_id}
        </p>
        <div className="detail-stats">
          <b>
            {row.stats.percent}%<small>progresso</small>
          </b>
          <b>
            {Math.round(row.stats.average)}%<small>nota média</small>
          </b>
          <b>
            {date(row.stats.lastActivity)}
            <small>última atividade</small>
          </b>
        </div>
        <h3>Progresso por parte</h3>
        <div className="parts-grid">
          {parts.map(([start, end, label]) => {
            const count = row.stats.progress.filter(
              (item) =>
                item.slides.slide_number >= start &&
                item.slides.slide_number <= end &&
                item.study_gate_completed,
            ).length;
            return (
              <div key={label}>
                <span>{label}</span>
                <b>
                  {count}/{end - start + 1}
                </b>
              </div>
            );
          })}
        </div>
        <h3>Histórico de tentativas</h3>
        {row.stats.attempts.length ? (
          <ul className="attempt-list">
            {row.stats.attempts.map((attempt) => (
              <li key={attempt.id}>
                <span>{attempt.quizzes?.title || "Quiz"}</span>
                <b>{attempt.score}%</b>
                <small>{date(attempt.completed_at)}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p>Nenhuma tentativa registrada.</p>
        )}
        <h3>Dificuldades técnicas</h3>
        {Object.keys(themes).length ? (
          <ul>
            {Object.entries(themes)
              .sort((a, b) => b[1] - a[1])
              .map(([theme, count]) => (
                <li key={theme}>
                  {theme}: {count} questão(ões) errada(s)
                </li>
              ))}
          </ul>
        ) : (
          <p>Nenhuma questão errada registrada.</p>
        )}
        {certificate ? (
          <section className="certificate-box">
            <p>
              Certificado:{" "}
              {certificate.status === "revoked" ? "Revogado" : "Emitido"}
            </p>
            {certificate.status === "issued" && (
              <p>
                Código: {certificate.certificate_code || "Indisponível"} ·
                Emissão: {date(certificate.issued_at)}{" "}
                {certificate.download_available ? (
                  <button
                    type="button"
                    className="platform-link"
                    onClick={() => onDownloadCertificate(certificate.id)}
                  >
                    Baixar PDF
                  </button>
                ) : (
                  <span>PDF ainda não disponível.</span>
                )}
              </p>
            )}
          </section>
        ) : (
          <p>Certificado: Não emitido</p>
        )}
        {certificateMessage && (
          <p className="dashboard-muted">{certificateMessage}</p>
        )}
      </article>
    </div>
  );
}
