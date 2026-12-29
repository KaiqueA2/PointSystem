import AlignmentSimulator from '../../components/AlignmentSimulator';
import { content } from './content';
export { content };
export default function Slide20({ markStudy }) {
  return <section className="slide placeholder-slide slide-20" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">20 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Acompanhar posição da peça com referência e compensação.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">⌖</span><strong>IMAGEM-BASE E FIXTURE</strong><span>Referência acompanha deslocamento da peça.</span><small>Slide 20 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>REFERÊNCIA E COMPENSAÇÃO</span><b>Ajuste o deslocamento</b><p>Use a simulação para alinhar peça e ROI; interação conclui Study Gate.</p><AlignmentSimulator onStudy={markStudy} /></div></div>
  </div></section>;
}
