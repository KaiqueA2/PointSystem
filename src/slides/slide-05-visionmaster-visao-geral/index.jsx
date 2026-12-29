import Flashcard from '../../components/Flashcard';
import { content } from './content';

export { content };

export default function Slide05({ markStudy }) {
  return <section className="slide placeholder-slide slide-05" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">05 / PARTE 2 <span className="eyebrow-line" /> VISIONMASTER</div><div className="placeholder-part">PARTE 2 – VISIONMASTER</div><h1>{content.title}</h1><p className="subtitle">{content.subtitle}</p>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">⌁</span><strong>PLATAFORMA GRÁFICA DE VISÃO</strong><span>Operadores encadeados formam fluxo de processamento.</span><small>Slide 5 de 28</small></div><div className="placeholder-info"><span>ESTUDO INTERATIVO</span><b>Conceitos do VisionMaster</b>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
