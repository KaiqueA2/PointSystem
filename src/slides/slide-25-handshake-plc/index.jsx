import GraphifyWrapper from '../../components/GraphifyWrapper';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-25" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">25 / PARTE 4 <span className="eyebrow-line" /> INTEGRAÇÃO E PRÁTICAS</div><div className="placeholder-part">PARTE 4 – INTEGRAÇÃO E PRÁTICAS</div><h1>Sobre a Hikrobot – Parte 4</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Sincronizar sistema de visão e PLC pelo handshake operacional.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">↔</span><strong>HANDSHAKE COM PLC</strong><span>READY inicia ciclo; TRIGGER dispara; BUSY processa; RESULT confirma.</span><small>Slide 25 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>FLUXO OPERACIONAL</span><b>Sinais em sequência</b><p>Interaja com cada estado para registrar o handshake.</p><GraphifyWrapper id="graph-25" nodes={content.nodes} edges={content.edges} markStudy={markStudy} /></div></div>
  </div></section>;
}
