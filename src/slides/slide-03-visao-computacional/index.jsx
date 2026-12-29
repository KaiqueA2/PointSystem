import GraphifyWrapper from '../../components/GraphifyWrapper';
import { content } from './content';

export { content };

export default function Slide03({ markStudy }) {
  return <section className="slide lesson-slide slide-03" data-slide={content.slide}><div className="lesson-content">
    <div className="eyebrow">03 / PARTE 1 <span className="eyebrow-line" /> VISÃO INDUSTRIAL</div>
    <div className="lesson-heading"><div><span className="lesson-kicker">DA IMAGEM À DECISÃO DE PROCESSO</span><h1>O que é visão computacional industrial</h1><p className="subtitle">{content.subtitle}</p></div><div className="lesson-objective"><span>◎ OBJETIVO</span>Descrever as etapas de uma inspeção por visão.</div></div>
    <div className="process-panel"><div className="process-diagram"><GraphifyWrapper id="graphify-slide-03" nodes={content.nodes} edges={content.edges} markStudy={markStudy} /></div><div className="process-detail"><span>EXPLORE O FLUXO</span><strong>Inspeção por visão</strong><p>{content.tip}</p></div></div>
    <div className="lesson-bottom-grid"><div className="principle-callout"><span>PRINCÍPIO DE INSPEÇÃO</span><strong>A qualidade começa na imagem, não na ferramenta.</strong><small>Requisito de qualidade → imagem adequada → ferramenta → resultado</small></div><div className="callout"><strong>Troubleshooting:</strong> {content.troubleshooting}</div></div>
  </div></section>;
}
