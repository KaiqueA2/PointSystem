import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-15" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">15 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> {content.topics[0]}</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">SC</span><strong>VISÃO GERAL DO SCMVS</strong><span>Configurar dispositivo, esquema e ferramentas.</span><small>Slide 15 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>CONFIGURAÇÃO DE SENSORES</span><b>Conheça o ambiente SCMVS</b><p>{content.topics[0]}</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
