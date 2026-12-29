import Flashcard from '../../components/Flashcard';
import GraphifyWrapper from '../../components/GraphifyWrapper';
import { content } from './content';
export { content };
const nodes = [{ id: 'part-1', label: 'Parte 1 · Introdução' }, { id: 'part-2', label: 'Parte 2 · VisionMaster' }, { id: 'part-3', label: 'Parte 3 · SCMVS' }, { id: 'part-4', label: 'Parte 4 · Integração' }];
const edges = [{ from: 'part-1', to: 'part-2' }, { from: 'part-2', to: 'part-3' }, { from: 'part-3', to: 'part-4' }];
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-28" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">28 / PARTE 4 <span className="eyebrow-line" /> INTEGRAÇÃO E PRÁTICAS</div><div className="placeholder-part">PARTE 4 – INTEGRAÇÃO E PRÁTICAS</div><h1>Sobre a Hikrobot – Parte 4</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Consolidar aprendizado e referências do treinamento.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">✓</span><strong>ENCERRAMENTO</strong><span>Retome as quatro partes e confirme o checklist final.</span><small>Slide 28 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>VISÃO DO TREINAMENTO</span><b>Do início à integração</b><p>Interaja com cada parte para revisar o percurso completo.</p><GraphifyWrapper id="graph-28" nodes={nodes} edges={edges} markStudy={markStudy} />{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
