import { useEffect, useState } from "react";
import StudyGate from "./components/StudyGate";
import Slide01, { content as slide01 } from "./slides/slide-01-capa";
import Slide02, { content as slide02 } from "./slides/slide-02-introducao";
import Slide03, {
  content as slide03,
} from "./slides/slide-03-visao-computacional";
import Slide04, {
  content as slide04,
} from "./slides/slide-04-familias-hikrobot";
import Slide05, {
  content as slide05,
} from "./slides/slide-05-visionmaster-visao-geral";
import Slide06, {
  content as slide06,
} from "./slides/slide-06-arquitetura-fluxo";
import Slide07, {
  content as slide07,
} from "./slides/slide-07-interface-principal";
import Slide08, {
  content as slide08,
} from "./slides/slide-08-aquisicao-camera";
import Slide09, {
  content as slide09,
} from "./slides/slide-09-localizacao-posicao";
import Slide10, {
  content as slide10,
} from "./slides/slide-10-ferramentas-medicao";
import Slide11, { content as slide11 } from "./slides/slide-11-reconhecimento";
import Slide12, {
  content as slide12,
} from "./slides/slide-12-presenca-cor-defeitos";
import Slide13, {
  content as slide13,
} from "./slides/slide-13-logica-julgamento";
import Slide14, {
  content as slide14,
} from "./slides/slide-14-comunicacao-scripts";
import Slide15, {
  content as slide15,
} from "./slides/slide-15-scmvs-visao-geral";
import Slide16, {
  content as slide16,
} from "./slides/slide-16-conexao-sensores";
import Slide17, { content as slide17 } from "./slides/slide-17-ativacao-perfis";
import Slide18, { content as slide18 } from "./slides/slide-18-criacao-esquema";
import Slide19, { content as slide19 } from "./slides/slide-19-camera-trigger";
import Slide20, {
  content as slide20,
} from "./slides/slide-20-imagem-base-fixture";
import Slide21, {
  content as slide21,
} from "./slides/slide-21-ferramentas-inspecao";
import Slide22, { content as slide22 } from "./slides/slide-22-io-comunicacao";
import Slide23, {
  content as slide23,
} from "./slides/slide-23-monitoramento-backup";
import Slide24, { content as slide24 } from "./slides/slide-24-calibracao";
import Slide25, { content as slide25 } from "./slides/slide-25-handshake-plc";
import Slide26, {
  content as slide26,
} from "./slides/slide-26-diagnostico-falhas";
import Slide27, {
  content as slide27,
} from "./slides/slide-27-manutencao-seguranca";
import Slide28, { content as slide28 } from "./slides/slide-28-encerramento";
import "./app.css";

const slides = [
  slide01,
  slide02,
  slide03,
  slide04,
  slide05,
  slide06,
  slide07,
  slide08,
  slide09,
  slide10,
  slide11,
  slide12,
  slide13,
  slide14,
  slide15,
  slide16,
  slide17,
  slide18,
  slide19,
  slide20,
  slide21,
  slide22,
  slide23,
  slide24,
  slide25,
  slide26,
  slide27,
  slide28,
];
const components = [
  Slide01,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide06,
  Slide07,
  Slide08,
  Slide09,
  Slide10,
  Slide11,
  Slide12,
  Slide13,
  Slide14,
  Slide15,
  Slide16,
  Slide17,
  Slide18,
  Slide19,
  Slide20,
  Slide21,
  Slide22,
  Slide23,
  Slide24,
  Slide25,
  Slide26,
  Slide27,
  Slide28,
];
const roteiroPaths = {
  1: "parte-1-introducao/slide-01-capa.md",
  2: "parte-1-introducao/slide-02-introducao.md",
  3: "parte-1-introducao/slide-03-visao-computacional.md",
  4: "parte-1-introducao/slide-04-familias-hikrobot.md",
  5: "parte-2-visionmaster/slide-05-visionmaster-visao-geral.md",
  6: "parte-2-visionmaster/slide-06-arquitetura-fluxo.md",
  7: "parte-2-visionmaster/slide-07-interface-principal.md",
  8: "parte-2-visionmaster/slide-08-aquisicao-camera.md",
  9: "parte-2-visionmaster/slide-09-localizacao-posicao.md",
  10: "parte-2-visionmaster/slide-10-ferramentas-medicao.md",
  11: "parte-2-visionmaster/slide-11-ferramentas-reconhecimento.md",
  12: "parte-2-visionmaster/slide-12-ferramentas-presenca-cor-defeitos.md",
  13: "parte-2-visionmaster/slide-13-logica-julgamento.md",
  14: "parte-2-visionmaster/slide-14-comunicacao-scripts.md",
  15: "parte-3-scmvs/slide-15-scmvs-visao-geral.md",
  16: "parte-3-scmvs/slide-16-conexao-sensores.md",
  17: "parte-3-scmvs/slide-17-ativacao-perfis.md",
  18: "parte-3-scmvs/slide-18-criacao-esquema.md",
  19: "parte-3-scmvs/slide-19-camera-trigger-iluminacao.md",
  20: "parte-3-scmvs/slide-20-imagem-base-fixture.md",
  21: "parte-3-scmvs/slide-21-ferramentas-inspecao.md",
  22: "parte-3-scmvs/slide-22-io-comunicacao-saidas.md",
  23: "parte-3-scmvs/slide-23-monitoramento-logs-backup.md",
  24: "parte-4-integracao-praticas/slide-24-calibracao-ajustes.md",
  25: "parte-4-integracao-praticas/slide-25-handshake-plc.md",
  26: "parte-4-integracao-praticas/slide-26-diagnostico-falhas.md",
  27: "parte-4-integracao-praticas/slide-27-manutencao-seguranca.md",
  28: "parte-4-integracao-praticas/slide-28-encerramento-referencias.md",
};

export default function App() {
  const initial = Number(
    location.hash.match(/slide-(\d+)/)?.[1] ||
      localStorage.getItem("hikrobot-slide") ||
      1,
  );
  const [currentIndex, setCurrentIndex] = useState(
    Math.min(Math.max(initial - 1, 0), slides.length - 1),
  );
  const [notes, setNotes] = useState(false);
  const [overview, setOverview] = useState(false);
  const [roteiro, setRoteiro] = useState("");
  const [touchStart, setTouchStart] = useState(null);
  const meta = slides[currentIndex];
  const CurrentSlide = components[currentIndex];

  const setSlide = (index) => {
    const next = Math.min(Math.max(index, 0), slides.length - 1);
    setCurrentIndex(next);
    localStorage.setItem("hikrobot-slide", String(next + 1));
    history.replaceState(null, "", `#slide-${next + 1}`);
  };
  const move = (delta) => setSlide(currentIndex + delta);

  useEffect(() => {
    const onKey = (event) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName))
        return;
      const key = event.key.toLowerCase();
      if (key === "arrowright" || key === "pagedown" || key === " ") {
        event.preventDefault();
        move(1);
      }
      if (key === "arrowleft" || key === "pageup") {
        event.preventDefault();
        move(-1);
      }
      if (key === "home") setSlide(0);
      if (key === "end") setSlide(slides.length - 1);
      if (key === "n") toggleNotes();
      if (key === "o") setOverview((value) => !value);
      if (key === "f")
        document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen?.();
      if (key === "escape") {
        setNotes(false);
        setOverview(false);
        setRoteiro("");
      }
    };
    const onHash = () => {
      const slide = Number(location.hash.match(/slide-(\d+)/)?.[1]);
      if (slide)
        setCurrentIndex(Math.min(Math.max(slide - 1, 0), slides.length - 1));
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  });

  const openRoteiro = async () => {
    const path = `/roteiros/${roteiroPaths[meta.slide]}`;
    try {
      const response = await fetch(path);
      const contentType = response.headers.get("content-type") || "";
      if (!response.ok || contentType.includes("text/html")) {
        setRoteiro("Roteiro indisponível para este slide.");
        return;
      }
      setRoteiro(await response.text());
    } catch {
      setRoteiro("Não foi possível carregar o roteiro. Tente novamente.");
    }
  };
  const toggleNotes = () => {
    setNotes((value) => !value);
    openRoteiro();
  };

  return (
    <main
      className={`app-shell${notes ? " notes-open" : ""}`}
      onTouchStart={(event) => setTouchStart(event.changedTouches[0].screenX)}
      onTouchEnd={(event) => {
        if (touchStart === null) return;
        const distance = event.changedTouches[0].screenX - touchStart;
        setTouchStart(null);
        if (Math.abs(distance) > 55) move(distance < 0 ? 1 : -1);
      }}
    >
      <div className="progress-track">
        <span
          style={{ width: `${((currentIndex + 1) / slides.length) * 100}%` }}
        />
      </div>
      <header className="topbar">
        <button
          className="brand"
          onClick={() => setSlide(0)}
          aria-label="Ir para o primeiro slide"
        >
          <span className="brand-mark">A2</span>
          <span className="brand-name">
            VISION
            <br />
            <b>EXPERTS</b>
          </span>
        </button>
        <div className="training-label">
          TREINAMENTO HIKROBOT <span>/</span> VISÃO INDUSTRIAL
        </div>
        <div className="top-actions">
          <button
            className="icon-button"
            onClick={() => setOverview(true)}
            aria-label="Abrir visão geral"
          >
            ◫
          </button>
          <button
            className="icon-button"
            onClick={toggleNotes}
            aria-label="Abrir notas"
          >
            ▤
          </button>
          <button
            className="icon-button"
            onClick={() => document.documentElement.requestFullscreen?.()}
            aria-label="Ativar tela cheia"
          >
            ⛶
          </button>
        </div>
      </header>
      <section id="presentation" aria-live="polite">
        <div className="slide-frame">
          <StudyGate
            key={meta.slide}
            gateId={`slide-${meta.slide}`}
            required={meta.gate?.required || []}
            quiz={meta.quiz}
          >
            {(markStudy) => <CurrentSlide markStudy={markStudy} />}
          </StudyGate>
        </div>
      </section>
      <footer className="bottom-bar">
        <button onClick={() => move(-1)} disabled={currentIndex === 0}>
          ‹ Anterior
        </button>
        <span>
          Slide {currentIndex + 1} de {slides.length}
        </span>
        <button
          onClick={() => move(1)}
          disabled={currentIndex === slides.length - 1}
        >
          Próximo ›
        </button>
      </footer>
      {overview && (
        <div className="overview-overlay" role="dialog" aria-modal="true" aria-labelledby="overview-title">
          <div className="overview-card">
            <button className="close-button" onClick={() => setOverview(false)} aria-label="Fechar visão geral">
              ×
            </button>
            <h2 id="overview-title" className="sr-only">Visão geral dos slides</h2>
            <div className="overview-grid">
              {slides.map((item, index) => (
                <button
                  key={item.slide}
                  className="overview-item"
                  onClick={() => {
                    setSlide(index);
                    setOverview(false);
                  }}
                >
                  <b>{String(item.slide).padStart(2, "0")}</b>
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {roteiro && (
        <div
          className="roteiro-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="roteiro-title"
          onClick={(event) =>
            event.target === event.currentTarget && setRoteiro("")
          }
        >
          <article className="roteiro-modal__content">
            <button className="close-button" onClick={() => setRoteiro("")} aria-label="Fechar roteiro">
              ×
            </button>
            <h2 id="roteiro-title">Roteiro do slide</h2>
            <pre>{roteiro}</pre>
          </article>
        </div>
      )}
    </main>
  );
}
