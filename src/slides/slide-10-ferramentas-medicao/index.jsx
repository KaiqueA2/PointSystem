import GraphifyWrapper from '../../components/GraphifyWrapper';
import { content } from './content';
export { content };
export default function Slide10({ markStudy }) {
  return <section className="slide placeholder-slide slide-10" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">10 / PARTE 2 <span className="eyebrow-line" /> VISIONMASTER</div><div className="placeholder-part">PARTE 2 – VISIONMASTER</div><h1>Sobre a Hikrobot – Parte 2</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Conteúdo visual pendente no backup.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">⌁</span><strong>AGUARDANDO IMAGEM E ROTEIRO</strong><span>Asset `vm-05` está pendente em `images-map.json`.</span><small>Slide 10 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>ESTRUTURA RESERVADA</span><b>Imagem + tópicos + objetivo</b><p>Ferramentas de medição aguardam material oficial.</p><GraphifyWrapper id="graphify-slide-10" nodes={content.nodes} edges={content.edges} markStudy={markStudy} /></div></div>
  </div></section>;
}