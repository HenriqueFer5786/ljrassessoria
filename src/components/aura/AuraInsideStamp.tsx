'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import { BadgeCheck, FileSearch, MapPin } from 'lucide-react';
import styles from './AuraInsideStamp.module.css';

const commitments = [
  { title: 'Auditoria isenta', description: 'Análise técnica e independente', icon: FileSearch },
  { title: 'Suporte local', description: 'Alfenas e região', icon: MapPin },
  { title: 'Consultoria sem custo', description: 'Sem taxa de assessoria', icon: BadgeCheck },
] as const;

export function AuraInsideStamp() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    card.style.setProperty('--light-x', `${x * 100}%`);
    card.style.setProperty('--light-y', `${y * 100}%`);
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 15}deg`);
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 19}deg`);
    card.style.setProperty('--shadow-x', `${(0.5 - x) * 18}px`);
  }

  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    const card = event.currentTarget;
    ['--light-x', '--light-y', '--tilt-x', '--tilt-y', '--shadow-x'].forEach(property => card.style.removeProperty(property));
  }

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="commitment-title" data-visible={visible}>
      <div className={styles.card} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
        <div className={styles.ambient} aria-hidden="true" />
        <div className={styles.layout}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}><span /> Nosso compromisso</span>
            <h2 id="commitment-title" className={styles.title}>
              <span>Sua saúde.</span>
              <span>Seus interesses.</span>
              <span>Nossa prioridade.</span>
            </h2>
            <p className={styles.description}>
              Uma assessoria independente, orientada por escolhas conscientes. Buscamos o equilíbrio entre qualidade da rede credenciada e previsibilidade financeira, com cuidado contínuo após a contratação.
            </p>
          </div>

          <div className={styles.visual} aria-hidden="true">
            <div className={styles.halo} />
            <div className={styles.outerRing} />
            <div className={styles.innerRing} />
            <div className={styles.orbit} />
            <div className={styles.groundShadow} />
            <div className={styles.perspective}>
              <div className={styles.floating}>
                <div className={styles.glass}>
                  <div className={styles.monogram}>
                    <Image src="/images/brand/monograma-white.png" alt="" fill sizes="(max-width: 767px) 100px, 170px" className={styles.logo} />
                    <span className={styles.logoSurface} />
                  </div>
                  <span className={styles.reflection} />
                </div>
              </div>
            </div>
            <div className={styles.signature}><span /> LJR / INDEPENDÊNCIA E CUIDADO</div>
          </div>
        </div>

        <ul className={styles.commitments}>
          {commitments.map(({ title, description, icon: Icon }) => (
            <li key={title} className={styles.commitment}>
              <span className={styles.featureIcon}><Icon size={23} strokeWidth={1.55} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
