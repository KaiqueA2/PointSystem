import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { calculateQuizAverage, trainingData } from "../data/trainingData";
import { getNextActivity } from "./nextActivity";
import "./dashboard.css";

const parts = [
  [1, 4, "Parte 1 — Introdução"],
  [5, 14, "Parte 2 — VisionMaster"],
  [15, 23, "Parte 3 — SCMVS"],
  [24, 28, "Parte 4 — Integração e aplicação"],
];
const date = (value) =>
  value
    ? new Date(value).toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : "—";

function partStats(progress, range) {
  const [start, end] = range;
  const done = progress.filter(
    (item) =>
      item.slides.slide_number >= start &&
      item.slides.slide_number <= end &&
      item.study_gate_completed,
  ).length;
  return {
    done,
    total: end - start + 1,
    percent: Math.round((done / (end - start + 1)) * 100),
  };
}

function attemptQuestions(attempt, data) {
  return data.answers
    .filter((answer) => answer.attempt_id === attempt.id)
    .map((answer) => ({
      answer,
      question: data.questions.find(
        (question) => question.id === answer.question_id,
      ),
    }))
    .filter((item) => item.question);
}

export default function StudentDashboard({ onTraining, onLogout }) {
  const { user, profile } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [certificateMessage, setCertificateMessage] = useState("");
  const [issuing, setIssuing] = useState(false);
  const [downloading, setDownloading] = useState(false);
  useEffect(() => {
    let active = true;
    trainingData
      .getCourse("hikrobot-a2")
      .then((course) => trainingData.getStudentDashboard(user.id, course.id))
      .then((dashboard) => active && setData(dashboard))
      .catch(
        (reason) =>
          active && setError(reason.message || "Falha ao carregar seus dados."),
      );
    return () => {
      active = false;
    };
  }, [user.id]);

  const average = data ? calculateQuizAverage(data.attempts) : 0;
  const completed =
    data?.progress.filter((item) => item.study_gate_completed).length || 0;
  const slideCount = data?.course.slide_count || 0;
  const percent = slideCount
    ? Math.round((completed / slideCount) * 100)
    : 0;
  const lastActivity = data?.progress[0]?.last_activity_at;
  const nextSlideData = data
    ? getNextActivity(data.slides, data.progress, slideCount)
    : null;
  const courseComplete = Boolean(slideCount && completed === slideCount);
  const reviewSlide = data?.slides?.find((item) => item.slide_number === 1);
  const targetSlide = courseComplete
    ? reviewSlide?.slide_number
    : nextSlideData?.slide_number;
  const nextPart = parts.find(
    ([start, end]) =>
      nextSlideData?.slide_number >= start &&
      nextSlideData?.slide_number <= end,
  )?.[2];
  const wrong = useMemo(
    () =>
      data
        ? data.answers
            .filter((answer) => !answer.is_correct)
            .map((answer) => ({
              answer,
              question: data.questions.find(
                (question) => question.id === answer.question_id,
              ),
              attempt: data.attempts.find(
                (attempt) => attempt.id === answer.attempt_id,
              ),
            }))
            .filter((item) => item.question)
        : [],
    [data],
  );
  const themes = useMemo(
    () =>
      wrong.reduce((map, item) => {
        const theme = item.question.technical_theme || "Sem tema";
        map[theme] = (map[theme] || 0) + 1;
        return map;
      }, {}),
    [wrong],
  );
  const certificate = data?.certificates.find(
    (item) => item.course_id === data.course.id,
  );

  if (error)
    return (
      <main className="platform-shell">
        <section className="platform-card">
          <h1>Falha ao carregar</h1>
          <p>{error}</p>
          <button type="button" onClick={onLogout}>
            Sair
          </button>
        </section>
      </main>
    );
  if (!data)
    return (
      <main className="platform-shell" aria-busy="true">
        <p role="status" aria-live="polite">Carregando seu treinamento…</p>
      </main>
    );
  const finalAttempt = data.attempts.find(
    (attempt) => attempt.quizzes?.final_quiz,
  );
  const requirements = [
    { label: `${slideCount} slides concluídos`, done: completed === slideCount && slideCount > 0 },
    { label: "Study Gates obrigatórios", done: completed === slideCount && slideCount > 0 },
    {
      label: "Quizzes aprovados com média de 70%",
      done: data.attempts.length > 0 && average >= 70,
    },
    {
      label: "Quiz final aprovado",
      done: Boolean(finalAttempt?.passed),
    },
  ];
  const eligible = requirements.every((item) => item.done) && !certificate;
  const issue = async () => {
    setIssuing(true);
    setCertificateMessage("");
    try {
      const response = await trainingData.issueCertificate(data.course.id);
      if (!response?.certificate?.id) {
        throw new Error("A API não confirmou a emissão do certificado.");
      }
      setData((current) => ({
        ...current,
        certificates: [
          ...current.certificates.filter(
            (item) => item.course_id !== response.certificate.course_id,
          ),
          response.certificate,
        ],
      }));
      setCertificateMessage(
        response.certificate.status === "revoked"
          ? "O certificado existente está revogado. Procure a equipe responsável."
          : "Certificado emitido.",
      );
    } catch (reason) {
      setCertificateMessage(reason.message || "Falha ao emitir certificado.");
    } finally {
      setIssuing(false);
    }
  };
  const download = () => {
    setDownloading(true);
    setCertificateMessage("");
    window.open(
      `/api/certificates/${certificate.id}/download`,
      "_blank",
      "noopener,noreferrer",
    );
    setDownloading(false);
  };
  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <span className="platform-kicker">A2 / ALUNO</span>
          <h1>Olá, {profile?.display_name || user.username || "aluno"}</h1>
          <p>Seu próximo passo está pronto. Avance no seu ritmo.</p>
        </div>
        <div className="platform-actions">
          <button
            type="button"
            onClick={() => onTraining(targetSlide)}
            disabled={!targetSlide}
          >
            Continuar treinamento
          </button>
          <button
            type="button"
            className="platform-secondary"
            onClick={onLogout}
          >
            Sair
          </button>
        </div>
      </header>
      <section className="continue-panel" aria-labelledby="continue-title">
        <div>
          <span className="platform-kicker">PRÓXIMA ATIVIDADE</span>
          <h2 id="continue-title">
            {courseComplete
              ? "Revisar treinamento"
              : nextSlideData?.title || "Próxima atividade indisponível"}
          </h2>
          <p>
            {courseComplete
              ? reviewSlide
                ? "Você concluiu todos os slides. Revise os conteúdos quando precisar."
                : "Treinamento concluído. Os dados de revisão não estão disponíveis."
              : nextSlideData
                ? `${nextPart || "Treinamento Hikrobot"} · Slide ${nextSlideData.slide_number}`
                : "Não há dados suficientes para identificar a próxima atividade."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onTraining(targetSlide)}
          disabled={!targetSlide}
        >
          {courseComplete ? "Revisar agora" : "Estudar agora"}
        </button>
      </section>
      <section className="metric-grid">
        <Metric label="Progresso geral" value={`${percent}%`} />
        <Metric
          label="Slides concluídos"
          value={`${completed}/${data.course.slide_count}`}
        />
        <Metric label="Nota média atual" value={`${Math.round(average)}%`} />
        <Metric label="Quizzes realizados" value={data.attempts.length} />
      </section>
      <section className="dashboard-columns">
        <div className="dashboard-panel dashboard-panel-pad">
          <h2>Seu progresso</h2>
          <div className="student-progress-ring">
            <strong>{percent}%</strong>
            <span>treinamento concluído</span>
          </div>
          <div className="part-list">
            {parts.map(([start, end, label]) => {
              const stats = partStats(data.progress, [start, end]);
              const state =
                stats.percent === 100
                  ? "Concluída"
                  : stats.done
                    ? "Em andamento"
                    : "Disponível";
              return (
                <div className="part-progress" key={label}>
                  <div>
                    <span>{label}</span>
                    <b>
                      {state} · {stats.done}/{stats.total}
                    </b>
                  </div>
                  <span
                    className="mini-progress"
                    aria-label={`${stats.percent}% concluído`}
                  >
                    <i style={{ width: `${stats.percent}%` }} />
                  </span>
                </div>
              );
            })}
          </div>
          <p className="dashboard-muted">
            Última atividade: {date(lastActivity)}
          </p>
        </div>
        <div className="dashboard-panel dashboard-panel-pad">
          <h2>Status</h2>
          <div className="status-block">
            <span>Treinamento</span>
            <b>
              {courseComplete
                ? "Concluído"
                : percent
                  ? "Em andamento"
                  : "Não iniciado"}
            </b>
          </div>
          <div className="status-block">
            <span>Aprovação</span>
            <b className={average >= 70 ? "good-text" : ""}>
              {data.attempts.length
                ? average >= 70
                  ? "Aprovado"
                  : "Em recuperação"
                : "Ainda não avaliado"}
            </b>
          </div>
          <div className="status-block">
            <span>Certificado</span>
            <b>
              {certificate?.status === "revoked"
                ? "Revogado"
                : certificate?.status === "issued"
                ? "Emitido"
                : requirements.every((item) => item.done)
                  ? "Elegível"
                  : "Em andamento"}
            </b>
          </div>
          <h3>Requisitos</h3>
          <ul className="requirement-list">
            {requirements.map((item) => (
              <li
                key={item.label}
                className={item.done ? "requirement-done" : ""}
              >
                {item.done ? "✓" : "○"} {item.label}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="dashboard-panel dashboard-panel-pad learning-summary">
        <div>
          <span className="platform-kicker">AVALIAÇÕES</span>
          <h2>Seus checkpoints</h2>
          <p className="dashboard-muted">
            {data.attempts.length
              ? `${data.attempts.length} tentativa(s) registrada(s), com média atual de ${Math.round(average)}%.`
              : "Ainda não há tentativas registradas. Os checkpoints aparecem aqui após serem realizados."}
          </p>
        </div>
        <div className="learning-summary__status">
          <strong>
            {data.attempts.length ? `${Math.round(average)}%` : "—"}
          </strong>
          <span>média atual</span>
        </div>
      </section>
      <section className="dashboard-panel dashboard-panel-pad">
        <h2>Histórico de quizzes</h2>
        {data.attempts.length ? (
          <div className="attempt-list">
            {data.attempts.map((attempt) => (
              <div className="attempt-row" key={attempt.id}>
                <span>
                  <strong>{attempt.quizzes?.title || "Quiz"}</strong>
                  <small>
                    {date(attempt.completed_at)} ·{" "}
                    {attemptQuestions(attempt, data).length} questões
                  </small>
                </span>
                <b>{attempt.score}%</b>
                <span
                  className={`status ${attempt.passed ? "status-concluído" : "status-em-andamento"}`}
                >
                  {attempt.passed ? "Aprovado" : "Abaixo da meta"}
                </span>
                <button
                  type="button"
                  className="platform-link"
                  onClick={() =>
                    setExpanded(expanded === attempt.id ? null : attempt.id)
                  }
                >
                  {expanded === attempt.id ? "Fechar" : "Detalhes"}
                </button>
                {expanded === attempt.id && (
                  <div className="attempt-details">
                    {attemptQuestions(attempt, data).map(
                      ({ answer, question }) => (
                        <p
                          key={question.id}
                          className={
                            answer.is_correct
                              ? "correct-answer"
                              : "wrong-answer"
                          }
                        >
                          {answer.is_correct ? "✓" : "✕"} {question.prompt}
                        </p>
                      ),
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="dashboard-muted">Nenhuma tentativa registrada.</p>
        )}
      </section>
      <section className="dashboard-columns">
        <div className="dashboard-panel dashboard-panel-pad">
          <h2>Dificuldades técnicas</h2>
          {Object.keys(themes).length ? (
            <ul className="difficulty-list">
              {Object.entries(themes)
                .sort((a, b) => b[1] - a[1])
                .map(([theme, count]) => (
                  <li key={theme}>
                    <span>{theme}</span>
                    <b>{count} erro(s)</b>
                  </li>
                ))}
            </ul>
          ) : (
            <p className="dashboard-muted">
              Nenhuma questão errada registrada.
            </p>
          )}
        </div>
        <div className="dashboard-panel dashboard-panel-pad">
          <h2>Certificado</h2>
          <p className="certificate-status">
            {certificate?.status === "revoked"
              ? "Certificado revogado. A emissão de um novo certificado requer análise administrativa."
              : certificate?.status === "issued"
              ? "Certificado emitido."
              : eligible
                ? "Requisitos atendidos. Solicite emissão segura."
                : "Certificado ainda não disponível."}
          </p>
          {certificate && (
            <div className="certificate-box">
              <b>{certificate.certificate_code}</b>
              <span>Emitido em {date(certificate.issued_at)}</span>
              {certificate.status === "issued" && certificate.download_available ? (
                <button type="button" onClick={download} disabled={downloading}>
                  {downloading ? "Preparando PDF…" : "Baixar PDF"}
                </button>
              ) : certificate.status === "issued" ? (
                <span>PDF ainda não disponível.</span>
              ) : null}
            </div>
          )}
          {eligible && (
            <button type="button" onClick={issue} disabled={issuing}>
              {issuing ? "Validando…" : "Emitir certificado"}
            </button>
          )}
          {certificateMessage && (
            <p className="dashboard-muted">{certificateMessage}</p>
          )}
          <ul className="requirement-list">
            {requirements
              .filter((item) => !item.done)
              .map((item) => (
                <li key={item.label}>Pendente: {item.label}</li>
              ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }) {
  return (
    <article className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
