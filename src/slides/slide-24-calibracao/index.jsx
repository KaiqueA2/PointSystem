import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-24" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">24 / PARTE 4 <span className="eyebrow-line" /> INTEGRAÇÃO E PRÁTICAS</div><div className="placeholder-part">PARTE 4 – INTEGRAÇÃO E PRÁTICAS</div><h1>Sobre a Hikrobot – Parte 4</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Ajustar calibração para manter resultado consistente.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">⌖</span><strong>CALIBRAÇÃO E AJUSTES</strong><span>Validar referência, tolerância e estabilidade do sistema.</span><small>Slide 24 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>INTEGRAÇÃO E PRÁTICAS</span><b>Ajustar antes de liberar</b><p>Use o checklist para revisar procedimento e documentação da calibração.</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
