import Flashcard from '../../components/Flashcard';
import { content } from './content';
import './styles.css';

export { content };

export default function Slide02({ markStudy }) {
  return <section className="slide lesson-slide slide-02" data-slide={content.slide}><div className="lesson-content">
    <div className="eyebrow">02 / PARTE 1 <span className="eyebrow-line" /> INTRODUÇÃO</div>
    <div className="lesson-heading"><div><span className="lesson-kicker">MAPA DA APRENDIZAGEM</span><h1>{content.title}</h1><p className="subtitle">{content.subtitle}</p></div><div className="lesson-objective"><span>◎ OBJETIVO</span>Identificar os objetivos e a estrutura da Parte 1.</div></div>
    <div className="lesson-columns"><div className="learning-map"><div className="learning-map__line" />{['VisionMaster e SCMVS','Arquitetura de visão','Interface e operadores','Sensores inteligentes','I/O e integração'].map((label, index) => <article className="learning-node" key={label}><span>0{index + 1}</span><b>{label}</b></article>)}<p className="learning-map__caption">DO SENSOR AO RESULTADO OK/NG</p></div><div className="lesson-study">{content.cards.map((card) => <Flashcard key={card.id} id={card.id} question={card.front} answer={card.back} onStudy={markStudy} />)}</div></div>
  </div></section>;
}
