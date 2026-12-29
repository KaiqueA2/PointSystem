import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide09({ markStudy }) {
  return <section className="slide placeholder-slide slide-09" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">09 / PARTE 2 <span className="eyebrow-line" /> VISIONMASTER</div><div className="placeholder-part">PARTE 2 – VISIONMASTER</div><h1>Sobre a Hikrobot – Parte 2</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Conteúdo visual pendente no backup.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">⌁</span><strong>AGUARDANDO IMAGEM E ROTEIRO</strong><span>Asset `vm-04` está pendente em `images-map.json`.</span><small>Slide 9 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>ESTRUTURA RESERVADA</span><b>Imagem + tópicos + objetivo</b><p>Localização e correção de posição aguardam material oficial.</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}