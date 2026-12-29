import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function SlideContainer({ slide, current = false, children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (!current || !ref.current) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(ref.current.querySelectorAll('[data-reveal]'),
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' },
      );
    }, ref);
    return () => context.revert();
  }, [current]);

  return (
    <section ref={ref} className="slide lesson-slide" data-slide={slide} aria-hidden={!current}>
      <header className="slide-header" data-reveal>
        <span>SCMVS / {String(slide).padStart(2, '0')}</span>
      </header>
      <div className="slide-content">{children}</div>
      <footer className="slide-footer" data-reveal>Treinamento Hikrobot</footer>
    </section>
  );
}
