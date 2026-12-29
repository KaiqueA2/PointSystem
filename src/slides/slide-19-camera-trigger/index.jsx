import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-19" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">19 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> {content.topics[0]}</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">◉</span><strong>CÂMERA, TRIGGER E ILUMINAÇÃO</strong><span>Aquisição alinhada depende de sinal configurado.</span><small>Slide 19 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>AQUISIÇÃO ALINHADA</span><b>Trigger interno ou externo</b><p>Configure o sinal de disparo e sincronize iluminação antes da inspeção.</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
