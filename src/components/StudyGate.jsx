import { useEffect, useMemo, useState } from "react";
import Quiz from "./Quiz";
import { useAuth } from "../auth/AuthContext";
import { trainingData } from "../data/trainingData";

const STORAGE_KEY = "treinamento-hikrobot-study";

function readUserCompletion(userId) {
  if (!userId) return { completed: {}, storageError: "" };
  try {
    const saved = localStorage.getItem(`${STORAGE_KEY}:${userId}`);
    const completed = saved ? JSON.parse(saved) : {};
    if (!completed || typeof completed !== "object" || Array.isArray(completed)) {
      return {
        completed: {},
        storageError: "O progresso local salvo está em formato inválido.",
      };
    }
    return { completed, storageError: "" };
  } catch {
    return {
      completed: {},
      storageError: "Não foi possível ler o progresso salvo neste navegador.",
    };
  }
}

export default function StudyGate({ gateId, required = [], children, quiz }) {
  const { user } = useAuth();
  const [stored, setStored] = useState(() => ({
    userId: user?.id || null,
    ...readUserCompletion(user?.id),
  }));
  const [syncState, setSyncState] = useState({
    key: "",
    status: "idle",
    error: "",
  });
  const [retryToken, setRetryToken] = useState(0);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!user?.id || stored.userId === user.id) return;
    setStored({ userId: user.id, ...readUserCompletion(user.id) });
    setSyncState({ key: "", status: "idle", error: "" });
  }, [user?.id, stored.userId]);

  useEffect(() => {
    if (!user?.id || stored.userId !== user.id) return;
    try {
      localStorage.setItem(
        `${STORAGE_KEY}:${user.id}`,
        JSON.stringify(stored.completed),
      );
      if (stored.storageError) {
        setStored((current) =>
          current.userId === user.id
            ? { ...current, storageError: "" }
            : current,
        );
      }
    } catch {
      if (!stored.storageError) {
        setStored((current) =>
          current.userId === user.id
            ? {
                ...current,
                storageError:
                  "Não foi possível salvar o progresso local neste navegador.",
              }
            : current,
        );
      }
    }
  }, [stored, user?.id]);

  const completed =
    stored.userId === user?.id ? stored.completed : {};
  const ready = useMemo(
    () => required.every((item) => completed[`${gateId}:${item}`]),
    [completed, gateId, required],
  );
  const syncKey = user?.id ? `${user.id}:${gateId}:${ready}` : "";

  const markComplete = (item) => {
    if (!user?.id) return;
    setStored((current) => {
      const base =
        current.userId === user.id
          ? current
          : { userId: user.id, ...readUserCompletion(user.id) };
      return {
        ...base,
        completed: {
          ...base.completed,
          [`${gateId}:${item}`]: true,
        },
      };
    });
  };

  useEffect(() => {
    const slideNumber = Number(gateId.match(/slide-(\d+)/)?.[1]);
    if (!user?.id || !slideNumber) return undefined;
    if (
      syncState.key === syncKey &&
      ["syncing", "synced", "checked", "error"].includes(syncState.status)
    ) {
      return undefined;
    }

    let active = true;
    setSyncState({ key: syncKey, status: "syncing", error: "" });
    const synchronize = async () => {
      const course = await trainingData.getCourse("hikrobot-a2");
      const slide = await trainingData.getSlide(course.id, slideNumber);
      const progress = await trainingData.getProgress(user.id, course.id);
      const alreadyCompleted = progress.some(
        (item) =>
          item.slide_id === slide.id && item.study_gate_completed,
      );

      if (alreadyCompleted) {
        setStored((current) => {
          const base =
            current.userId === user.id
              ? current
              : { userId: user.id, ...readUserCompletion(user.id) };
          return {
            ...base,
            completed: required.reduce(
              (result, item) => ({
                ...result,
                [`${gateId}:${item}`]: true,
              }),
              { ...base.completed },
            ),
          };
        });
      } else if (ready) {
        const saved = await trainingData.saveProgress(user.id, slide.id, true);
        if (
          saved?.slide_id !== slide.id ||
          saved?.study_gate_completed !== true
        ) {
          throw new Error("O servidor não confirmou a conclusão do slide.");
        }
      }

      if (active) {
        const confirmedReady = alreadyCompleted || ready;
        setSyncState({
          key: `${user.id}:${gateId}:${confirmedReady}`,
          status: confirmedReady ? "synced" : "checked",
          error: "",
        });
      }
    };

    synchronize().catch(() => {
      if (active) {
        setSyncState({
          key: syncKey,
          status: "error",
          error:
            "O progresso ainda não foi confirmado pelo servidor. Tente sincronizar novamente.",
        });
      }
    });
    return () => {
      active = false;
    };
  }, [
    gateId,
    ready,
    required,
    syncKey,
    user?.id,
    retryToken,
  ]);

  const answer = (option) => {
    if (!ready) {
      setToast("Interaja com todo conteúdo antes do quiz.");
      return;
    }
    setToast(option.correct ? "Resposta correta." : option.explanation);
  };

  return (
    <div className="study-gate">
      <div className="study-gate-content">
        {typeof children === "function" ? children(markComplete) : children}
      </div>
      {quiz && (
        <Quiz
          question={quiz.question}
          options={quiz.options}
          correctIndex={quiz.correctIndex}
          isUnlocked={ready}
          quizId={quiz.id}
          quizKey={`hikrobot-slide-${gateId.match(/slide-(\d+)/)?.[1] || ""}`}
        />
      )}
      {toast && (
        <div className="study-toast" role="status">
          {toast}
        </div>
      )}
      {stored.storageError && (
        <p className="study-sync-error" role="alert">
          {stored.storageError}
        </p>
      )}
      {syncState.key === syncKey && syncState.status === "syncing" && (
        <p className="study-sync-status" role="status" aria-live="polite">
          Confirmando progresso com o servidor…
        </p>
      )}
      {syncState.key === syncKey && syncState.status === "error" && (
        <div className="study-sync-error" role="alert">
          <p>{syncState.error}</p>
          <button
            type="button"
            onClick={() => {
              setSyncState({ key: "", status: "idle", error: "" });
              setRetryToken((current) => current + 1);
            }}
          >
            Tentar sincronizar novamente
          </button>
        </div>
      )}
    </div>
  );
}
