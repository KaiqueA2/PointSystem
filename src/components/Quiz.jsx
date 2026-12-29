import { useRef, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { trainingData } from '../data/trainingData';

export default function Quiz({ question, options = [], correctIndex = 0, isUnlocked = false, quizId = null, quizKey = null }) {
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverResult, setServerResult] = useState(null);
  const [canRetry, setCanRetry] = useState(false);
  const submissionKey = useRef(null);

  const submitSelected = async (index) => {
    if (!user || !(quizId || quizKey) || submitting) return;
    submissionKey.current ||= crypto.randomUUID();
    setCanRetry(false);
    setSubmitting(true);
    setMessage('Resposta selecionada. Registrando resultado…');
    try {
      const response = await trainingData.submitQuiz(
        quizId,
        [{ position: 1, selectedOption: index }],
        quizKey,
        submissionKey.current,
      );
      if (!response?.result) {
        throw new Error('O servidor não confirmou o resultado. Tente novamente.');
      }
      setServerResult(response.result);
      setMessage(`Resultado registrado: ${response.result.score ?? '—'}%${response.result.passed ? ' — aprovado.' : ' — abaixo do mínimo.'}`);
    } catch (error) {
      setCanRetry(true);
      setMessage(error.message || 'Resultado não persistido. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const answer = async (index) => {
    if (!isUnlocked || selected !== null || submitting) return;
    setSelected(index);
    if (user && (quizId || quizKey)) {
      await submitSelected(index);
    } else {
      setMessage('Resposta selecionada.');
    }
  };

  const completed = Boolean(serverResult);
  const progress = options.length ? 100 / options.length : 0;

  return (
    <section
      className={`quick-quiz${isUnlocked ? '' : ' is-locked'}${completed ? ' is-complete' : ''}`}
      aria-labelledby="quick-quiz-title"
    >
      <div className="quick-quiz__topline">
        <span>CHECKPOINT</span>
        <b>Questão 1 de 1</b>
      </div>
      <div
        className="quick-quiz__progress"
        role="progressbar"
        aria-label="Progresso do checkpoint"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={completed ? 100 : progress}
      >
        <span style={{ width: `${completed ? 100 : progress}%` }} />
      </div>
      <div className="quick-quiz__heading">
        <h2 id="quick-quiz-title">Verifique seu entendimento</h2>
        <p>{question}</p>
      </div>
      <div className="quick-quiz__choices" role="group" aria-label="Alternativas">
        {options.map((option, index) => {
          const label = typeof option === 'string' ? option : option.label;
          const explanation = typeof option === 'string' ? '' : option.explanation;
          const answered = selected !== null;
          const correct = serverResult ? Number(serverResult.score) === 100 && index === selected : !user && index === correctIndex;
          const state = answered && serverResult
            ? correct ? 'is-correct' : selected === index ? 'is-wrong' : ''
            : selected === index ? 'is-selected' : '';
          return (
            <button
              key={label}
              type="button"
              disabled={!isUnlocked || submitting || answered}
              aria-pressed={selected === index}
              className={state}
              onClick={() => answer(index)}
            >
              <span className="quick-quiz__option-marker" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
              <span>{label}</span>
              {selected === index && serverResult && <small>{correct ? 'Correto.' : explanation || 'Resposta incorreta.'}</small>}
            </button>
          );
        })}
      </div>
      <div className="quick-quiz__feedback" role="status" aria-live="polite">
        {message && <p>{message}</p>}
        {canRetry && selected !== null && (
          <button
            type="button"
            className="quick-quiz__retry"
            disabled={submitting}
            onClick={() => submitSelected(selected)}
          >
            {submitting ? 'Enviando…' : 'Tentar envio novamente'}
          </button>
        )}
        {serverResult && (
          <div className="quick-quiz__result">
            <strong>{serverResult.score}%</strong>
            <span>{serverResult.passed ? 'Aprovado' : 'Não aprovado'} · tentativa registrada</span>
          </div>
        )}
      </div>
      {!isUnlocked && <p className="quick-quiz__locked" role="note">Interaja com o conteúdo para liberar o desafio.</p>}
    </section>
  );
}
