import Flashcard from '../../components/Flashcard';
import { content } from './content';
export { content };
export default function Slide({ markStudy }) {
  return <section className="slide placeholder-slide slide-23" data-slide={content.slide}><div className="placeholder-content">
    <div className="eyebrow">23 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle">{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Preservar evidências para monitorar e recuperar a aplicação.</div>
    <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">◫</span><strong>MONITORAMENTO E BACKUP</strong><span>Logs ajudam diagnóstico; backup preserva configuração.</span><small>Slide 23 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>CONTINUIDADE OPERACIONAL</span><b>Registrar e recuperar</b><p>Use o checklist para confirmar procedimento e documentação antes da operação.</p>{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
