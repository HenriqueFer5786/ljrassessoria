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
  }

  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    const card = event.currentTarget;
    ['--light-x', '--light-y'].forEach(property => card.style.removeProperty(property));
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
            <div className={styles.watermark}>
              <Image src="/images/brand/monograma-white.png" alt="" fill sizes="(max-width: 767px) 220px, 350px" className={styles.logo} />
            </div>
            <div className={styles.stamp}>
              <svg className={styles.stampRing} viewBox="0 0 200 200" fill="currentColor">
                <defs>
                  <path id="ljr-commitment-circle" d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0" />
                </defs>
                <text fontSize="9.5" fontWeight="bold" letterSpacing="1.8" fill="currentColor">
                  <textPath href="#ljr-commitment-circle" startOffset="0%">
                    ★ LJR ASSESSORIA EM SAÚDE ★ CONSULTORIA INDEPENDENTE ★
                  </textPath>
                </text>
              </svg>
              <div className={styles.stampCenter}>
                <div className={styles.monogram}>
                  <Image src="/images/brand/monograma-white.png" alt="" fill sizes="(max-width: 767px) 80px, 96px" className={styles.logo} />
                </div>
              </div>
            </div>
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
