import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide13({ markStudy }) {
  return <section className="slide placeholder-slide slide-13" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">13 / PARTE 2 <span className="eyebrow-line" /> VISIONMASTER</div><div className="placeholder-part">PARTE 2 – VISIONMASTER</div><h1>Sobre a Hikrobot – Parte 2</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Combine critérios para decidir OK ou NG.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">OK / NG</span><strong>LÓGICA DE JULGAMENTO</strong><span>Critérios configurados formam resultado da inspeção.</span><small>Slide 13 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>CRITÉRIOS E OPERADORES</span><b>Combine evidências</b><p>Estude critérios e ative operadores usados no julgamento.</p><div className="scmvs-data-cards">{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div><div className="scmvs-data-cards"><button type="button" className="scmvs-data-card" onClick={() => markStudy('operador-e')}><strong>AND</strong><span>Todos critérios devem passar.</span></button><button type="button" className="scmvs-data-card" onClick={() => markStudy('operador-ou')}><strong>OR</strong><span>Uma condição pode passar.</span></button></div></div></div>
  </div></section>;
}
