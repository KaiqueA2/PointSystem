import GraphifyWrapper from '../../components/GraphifyWrapper';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-18" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">18 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Construir fluxo operacional em ordem.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">→</span><strong>CRIAÇÃO DE ESQUEMA</strong><span>O fluxo conecta operador, configuração e resultado.</span><small>Slide 18 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>FLUXO OPERACIONAL</span><b>Sequência do esquema</b><p>Interaja com cada etapa do fluxo para registrar estudo.</p><GraphifyWrapper id="graph-18" nodes={content.nodes} edges={content.edges} markStudy={markStudy} /></div></div>
  </div></section>;
}
