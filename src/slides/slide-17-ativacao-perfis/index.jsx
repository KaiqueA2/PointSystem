import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-17" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">17 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Conferir ativação, perfis e login conforme procedimento.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">SC</span><strong>ATIVAÇÃO E PERFIS</strong><span>Checklist de aplicação para acesso e configuração.</span><small>Slide 17 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>CHECKLIST DE APLICAÇÃO</span><b>Seguir procedimento</b><p>Conferir procedimento e documentação antes de operar.</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
