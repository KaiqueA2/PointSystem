import Flashcard from "../../components/Flashcard";
import { content } from "./content";
export { content };
export default function Slide({ markStudy }) {
  return (
    <section
      className="slide placeholder-slide slide-14"
      data-slide={content.slide}
    >
      <div className="placeholder-content">
        <div className="eyebrow">
          14 / PARTE 2 <span className="eyebrow-line" /> VISIONMASTER
        </div>
        <div className="placeholder-part">PARTE 2 – VISIONMASTER</div>
        <h1>Sobre a Hikrobot – Parte 2</h1>
        <p className="subtitle">{content.title}</p>
        <div className="learning-goal">
          <span>◎</span>
          <strong>ROTEIRO</strong> {content.topics[0]}
        </div>
        <div className="placeholder-grid">
          <div className="placeholder-card">
            <span className="placeholder-card-icon">↔</span>
            <strong>COMUNICAÇÃO E SCRIPTS</strong>
            <span>Enviar resultado com contrato e temporização definidos.</span>
            <small>Slide 14 de 28 · {content.subtitle}</small>
          </div>
          <div className="placeholder-info">
            <span>INTEGRAÇÃO DO RESULTADO</span>
            <b>Contrato antes da integração</b>
            <p>{content.topics[0]}</p>
            {content.cards.map((card) => (
              <Flashcard
                key={card.id}
                id={card.id}
                question={card.front}
                answer={card.back}
                onStudy={markStudy}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
