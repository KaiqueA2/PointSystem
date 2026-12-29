import GraphifyWrapper from '../../components/GraphifyWrapper';
import { content } from './content';

export { content };

export default function Slide06({ markStudy }) {
  return <section className="slide lesson-slide slide-06" data-slide={content.slide}><div className="lesson-content">
    <div className="eyebrow">06 / PARTE 2 <span className="eyebrow-line" /> VISIONMASTER</div><div className="lesson-heading"><div><span className="lesson-kicker">DEPENDÊNCIA DE DADOS</span><h1>{content.title}</h1><p className="subtitle">{content.subtitle}</p></div><div className="lesson-objective"><span>◎ OBJETIVO</span>Entender sequência e dependências do fluxo.</div></div>
    <div className="process-panel"><div className="process-diagram"><GraphifyWrapper id="graphify-slide-06" nodes={content.nodes} edges={content.edges} markStudy={markStudy} /></div><div className="process-detail"><span>FLUXO DE OPERADORES</span><strong>Saída alimenta próxima etapa</strong><p>{content.topics.join(' ')}</p></div></div>
  </div></section>;
}
