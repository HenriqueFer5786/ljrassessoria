'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import styles from './MonogramMotion.module.css';

const basePath = '/images/monograma';

interface StepInfo {
  id: number;
  label: string;
  sub: string;
}

const steps: StepInfo[] = [
  { id: 1, label: 'L', sub: 'Liderança' },
  { id: 2, label: 'J', sub: 'Justiça' },
  { id: 3, label: 'R', sub: 'Relacionamento' },
  { id: 4, label: 'Arco', sub: 'Proteção' },
  { id: 5, label: 'LJR', sub: 'Completo' },
];

export function MonogramMotion() {
  const containerRef = useRef<HTMLDivElement>(null);
  // assemblyStep: 0 (start), 1 (L), 2 (J), 3 (R), 4 (Arco), 5 (Unificado)
  const [assemblyStep, setAssemblyStep] = useState<number>(0);
  const [isExploded, setIsExploded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  // Progressive sequence timeline
  const runSequence = useCallback(() => {
    setAssemblyStep(0);
    setIsPlaying(true);
    setIsExploded(false);

    const t1 = setTimeout(() => setAssemblyStep(1), 350);  // L
    const t2 = setTimeout(() => setAssemblyStep(2), 1200); // J
    const t3 = setTimeout(() => setAssemblyStep(3), 2050); // R
    const t4 = setTimeout(() => setAssemblyStep(4), 2900); // Arco
    const t5 = setTimeout(() => {
      setAssemblyStep(5); // Completo
      setIsPlaying(false);
    }, 3750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  useEffect(() => {
    const cancel = runSequence();
    return cancel;
  }, [runSequence]);

  // Smooth 3D mouse parallax tracking
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = container.getBoundingClientRect();
      let clientX = 0;
      let clientY = 0;

      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      const x = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const y = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      targetX = Math.max(-1.1, Math.min(1.1, x));
      targetY = Math.max(-1.1, Math.min(1.1, y));
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      container.style.setProperty('--mouse-x', currentX.toFixed(4));
      container.style.setProperty('--mouse-y', currentY.toFixed(4));
      container.style.setProperty('--tilt-x', (-currentY * 16).toFixed(3) + 'deg');
      container.style.setProperty('--tilt-y', (currentX * 18).toFixed(3) + 'deg');
      container.style.setProperty('--sheen-x', ((currentX + 1) * 50).toFixed(1) + '%');
      container.style.setProperty('--sheen-y', ((currentY + 1) * 50).toFixed(1) + '%');

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    container.addEventListener('mouseleave', onPointerLeave);

    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      if (container) container.removeEventListener('mouseleave', onPointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`${styles.stageContainer} ${isExploded ? styles.exploded : ''}`}
      aria-label="Animação interativa de montagem da identidade LJR"
    >
      <div className={styles.stage}>
        {/* Ambient Glow & Halo */}
        <div className={styles.ambientGlow} />
        <div className={styles.specularSheen} />
        <div className={styles.orbitalRing} />

        {/* 3D Monogram Canvas with progressive layering */}
        <div className={styles.monogramCanvas}>
          {/* Layer 1: Letra L */}
          <div
            className={`${styles.partLayer} ${styles.layerL} ${assemblyStep >= 1 ? styles.visible : ''} ${assemblyStep === 1 ? styles.justArrived : ''}`}
          >
            <Image
              src={`${basePath}/01-letra-l.png`}
              alt="Letra L"
              fill
              sizes="(max-width: 640px) 240px, 360px"
              priority
              className={styles.imageFit}
            />
          </div>

          {/* Layer 2: Letra J */}
          <div
            className={`${styles.partLayer} ${styles.layerJ} ${assemblyStep >= 2 ? styles.visible : ''} ${assemblyStep === 2 ? styles.justArrived : ''}`}
          >
            <Image
              src={`${basePath}/02-letra-j.png`}
              alt="Letra J"
              fill
              sizes="(max-width: 640px) 240px, 360px"
              priority
              className={styles.imageFit}
            />
          </div>

          {/* Layer 3: Letra R */}
          <div
            className={`${styles.partLayer} ${styles.layerR} ${assemblyStep >= 3 ? styles.visible : ''} ${assemblyStep === 3 ? styles.justArrived : ''}`}
          >
            <Image
              src={`${basePath}/03-letra-r.png`}
              alt="Letra R"
              fill
              sizes="(max-width: 640px) 240px, 360px"
              priority
              className={styles.imageFit}
            />
          </div>

          {/* Layer 4: Arco */}
          <div
            className={`${styles.partLayer} ${styles.layerArc} ${assemblyStep >= 4 ? styles.visible : ''} ${assemblyStep === 4 ? styles.justArrived : ''}`}
          >
            <Image
              src={`${basePath}/04-arco.png`}
              alt="Arco"
              fill
              sizes="(max-width: 640px) 240px, 360px"
              priority
              className={styles.imageFit}
            />
          </div>

          {/* Layer 5: Master Unified Monogram (Reveals on step 5) */}
          <div
            className={`${styles.masterLayer} ${assemblyStep >= 5 && !isExploded ? styles.masterVisible : ''}`}
          >
            <Image
              src={`${basePath}/05-monograma-completo.png`}
              alt="Monograma Oficial LJR"
              fill
              sizes="(max-width: 640px) 260px, 380px"
              priority
              className={styles.imageFit}
            />
          </div>

          {/* Golden/Emerald Flash on completion */}
          <div className={`${styles.completionFlare} ${assemblyStep === 5 ? styles.flareActive : ''}`} />
        </div>

        {/* Floating Mini-Badges with 3D Depth */}
        <div className={`${styles.floatingBadge} ${styles.badgeTopRight}`}>
          <span className={styles.badgeSpark}>✦</span>
          <span>Consultoria Técnica</span>
        </div>

        <div className={`${styles.floatingBadge} ${styles.badgeBottomLeft}`}>
          <span className={styles.pulseDot} />
          <span>+10 Anos em Alfenas</span>
        </div>

        {/* Interactive Timeline & Step Indicator Bar */}
        <div className={styles.timelineBar}>
          <div className={styles.stepPills}>
            {steps.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`${styles.pillBtn} ${assemblyStep === s.id ? styles.pillActive : ''} ${assemblyStep > s.id ? styles.pillDone : ''}`}
                onClick={() => setAssemblyStep(s.id)}
                title={`Ir para etapa: ${s.label} (${s.sub})`}
              >
                <span className={styles.pillLabel}>{s.label}</span>
              </button>
            ))}
          </div>

          <div className={styles.timelineActions}>
            <button
              type="button"
              className={`${styles.actionBtn} ${isExploded ? styles.actionActive : ''}`}
              onClick={() => setIsExploded(!isExploded)}
              title="Separar partes em 3D"
            >
              {isExploded ? '⤡ Unir' : '⤢ 3D'}
            </button>
            <button
              type="button"
              className={styles.replayBtn}
              onClick={runSequence}
              title="Reiniciar animação de montagem"
            >
              ↻ Montar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
