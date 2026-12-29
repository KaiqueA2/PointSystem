import Flashcard from '../../components/Flashcard';
import { content } from './content';

export { content };

export default function Slide04({ markStudy }) {
  return <section className="slide lesson-slide slide-04" data-slide={content.slide}><div className="lesson-content">
    <div className="eyebrow">04 / PARTE 1 <span className="eyebrow-line" /> PORTFÓLIO</div>
    <div className="lesson-heading"><div><span className="lesson-kicker">FAMÍLIAS DE PRODUTOS</span><h1>Posicionamento da Hikrobot e famílias de produtos</h1><p className="subtitle">{content.subtitle}</p></div><div className="lesson-objective"><span>◎ OBJETIVO</span>Reconhecer as principais famílias de produtos.</div></div>
    <div className="product-learning-grid"><div className="product-mosaic">{content.families.map((item, index) => <Flashcard key={item.id} id={item.id} question={item.front} answer={item.back} onStudy={markStudy} />)}</div><div className="product-side"><div className="principle-callout"><span>COMPATIBILIDADE</span><strong>A família comercial não determina sozinha a compatibilidade com o software.</strong><small>Confirmar modelo, firmware e compatibilidade antes de programar.</small></div></div></div>
  </div></section>;
}
