import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-26" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">26 / PARTE 4 <span className="eyebrow-line" /> INTEGRAÇÃO E PRÁTICAS</div><div className="placeholder-part">PARTE 4 – INTEGRAÇÃO E PRÁTICAS</div><h1>Sobre a Hikrobot – Parte 4</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Isolar falhas com procedimento e documentação.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">!</span><strong>DIAGNÓSTICO DE FALHAS</strong><span>Use checklist para localizar causas antes de alterar configuração.</span><small>Slide 26 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>DIAGNÓSTICO OPERACIONAL</span><b>Conferir antes de corrigir</b><p>Revise procedimento e documentação para evitar ajustes sem evidência.</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
