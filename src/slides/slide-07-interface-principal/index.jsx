import { content } from './content';

export { content };

export default function Slide07({ markStudy }) {
  return <section className="slide lesson-slide slide-07" data-slide={content.slide}><div className="lesson-content">
    <div className="eyebrow">07 / PARTE 2 <span className="eyebrow-line" /> VISIONMASTER</div><div className="lesson-heading"><div><span className="lesson-kicker">WALKTHROUGH INTERATIVO</span><h1>{content.title}</h1><p className="subtitle">{content.subtitle}</p></div><div className="lesson-objective"><span>◎ OBJETIVO</span>Reconhecer áreas principais da interface.</div></div>
    <div className="visual-panel interface-mock"><div className="mock-toolbar"><span>VISIONMASTER</span><b>Flow1 · Inspection</b></div><div className="mock-body"><div className="mock-sidebar">{content.hotspots.slice(0, 2).map((item) => <button key={item.id} type="button" onClick={() => markStudy(item.id)}>{item.label}</button>)}</div><div className="mock-canvas"><div className="mock-image">ÁREA DE IMAGEM</div><div className="mock-nodes"><b>01</b><i>→</i><b>02</b><i>→</i><b>03</b></div></div><div className="mock-params">{content.hotspots.slice(2).map((item) => <button key={item.id} type="button" onClick={() => markStudy(item.id)}>{item.label}</button>)}</div></div></div>
  </div></section>;
}