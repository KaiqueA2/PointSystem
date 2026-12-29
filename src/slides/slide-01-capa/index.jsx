import capa from "../../../Imagens/capa-hikrobot.png";
// Substituir por: import logo from '../assets/logo-a2.png' (logo A2 Vision Experts)
import { content } from "./content";
import "./styles.css";

export { content };

export default function Slide01() {
  return (
    <section className="slide cover-slide slide-01" data-slide={content.slide}>
      <div className="cover-content">
        <div className="cover-copy">
          <div className="eyebrow cover-eyebrow">
            01 / TREINAMENTO HIKROBOT <span className="eyebrow-line" /> ABERTURA
          </div>
          <div className="part-badge">
            <span>PARTE 1</span>
            <b>INTRODUÇÃO</b>
          </div>
          <h1 className="cover-title">
            {content.title.replace(" HIKROBOT", "")} <em>HIKROBOT</em>
          </h1>
          <p className="cover-subtitle">{content.subtitle}</p>
          <p className="cover-context">{content.context}</p>
          <div className="cover-section">
            <span>{content.section}</span>
            <i />
          </div>
          <ul className="cover-topics">
            {content.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <p className="cover-disclaimer">{content.disclaimer}</p>
        </div>
        <div className="cover-visual">
          <div className="cover-placeholder cover-image">
            <img src={capa} alt={content.imageAlt} />
          </div>
          <div className="cover-visual-label">
            <span>A2 / INDUSTRIAL VISION</span>
            <b>01—28</b>
          </div>
        </div>
      </div>
    </section>
  );
}
