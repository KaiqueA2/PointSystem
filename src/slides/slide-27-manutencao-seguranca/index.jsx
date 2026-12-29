import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-27" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">27 / PARTE 4 <span className="eyebrow-line" /> INTEGRAÇÃO E PRÁTICAS</div><div className="placeholder-part">PARTE 4 – INTEGRAÇÃO E PRÁTICAS</div><h1>Sobre a Hikrobot – Parte 4</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Manter sistema seguro e disponível com prevenção.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">◇</span><strong>MANUTENÇÃO PREVENTIVA</strong><span>Preserve equipamento, configuração e segurança operacional.</span><small>Slide 27 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>CONTINUIDADE E SEGURANÇA</span><b>Prevenir antes da falha</b><p>Use o checklist para revisar procedimento e documentação de manutenção.</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
