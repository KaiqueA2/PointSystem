import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-21" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">21 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Revisar ferramentas de inspeção conforme procedimento.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">✓</span><strong>FERRAMENTAS DE INSPEÇÃO</strong><span>Checklist de aplicação para validar procedimento e documentação.</span><small>Slide 21 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>CHECKLIST DE APLICAÇÃO</span><b>Conferir antes de executar</b><p>Selecione o flashcard para revisar procedimento e documentação.</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
