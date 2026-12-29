import { content } from './content';
export { content };
export default function Slide08({ markStudy }) {
  return <section className="slide lesson-slide slide-08" data-slide={content.slide}><div className="lesson-content">
    <div className="eyebrow">08 / PARTE 2 <span className="eyebrow-line" /> VISIONMASTER</div><div className="lesson-heading"><div><span className="lesson-kicker">AQUISIÇÃO DE IMAGEM</span><h1>{content.title}</h1><p className="subtitle">{content.subtitle}</p></div><div className="lesson-objective"><span>◎ OBJETIVO</span>Configurar trigger, exposição e ganho.</div></div>
    <div className="slide-grid"><div className="visual-panel interface-mock"><div className="mock-toolbar"><span>CAMERA</span><b>Acquisition Settings</b></div><div className="mock-image">IMAGEM CAPTURADA</div><div className="marker-row">TRIGGER · EXPOSIÇÃO · GANHO</div></div><div className="teaching-panel"><div className="callout">VALIDAR AQUISIÇÃO ANTES DA INSPEÇÃO</div><ul className="topic-list">{content.topics.map((topic) => <li key={topic.id}><button type="button" onClick={() => markStudy(topic.id === 'topico-1' ? 'trigger' : topic.id === 'topico-2' ? 'exposicao' : 'ganho')}>{topic.text}</button></li>)}</ul></div></div>
  </div></section>;
}