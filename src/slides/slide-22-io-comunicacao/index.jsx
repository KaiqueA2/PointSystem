import GraphifyWrapper from '../../components/GraphifyWrapper';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-22" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">22 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Acompanhar sequência READY, TRIGGER, BUSY e RESULT.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">I/O</span><strong>COMUNICAÇÃO E SAÍDAS</strong><span>O resultado percorre estados definidos da inspeção.</span><small>Slide 22 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>FLUXO OPERACIONAL</span><b>Estados do ciclo</b><p>Interaja com cada estado para registrar a sequência de comunicação.</p><GraphifyWrapper id="graph-22" nodes={content.nodes} edges={content.edges} markStudy={markStudy} /></div></div>
  </div></section>;
}
