'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { MonogramMotion } from '@/components/brand/MonogramMotion';
import { services } from '@/content/services';
import { TypeReveal } from '@/components/ui/TypeReveal';
import styles from './HeroSection.module.css';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  // Smooth spotlight effect across the hero
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let targetX = 50;
    let targetY = 30;
    let currentX = 50;
    let currentY = 30;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      targetX = Math.max(0, Math.min(100, x));
      targetY = Math.max(0, Math.min(100, y));
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      hero.style.setProperty('--spotlight-x', `${currentX.toFixed(2)}%`);
      hero.style.setProperty('--spotlight-y', `${currentY.toFixed(2)}%`);

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-labelledby="home-title">
      {/* Dynamic Background Atmosphere */}
      <div className={styles.ambientMeshGlow} />
      <div className={styles.interactiveSpotlight} />
      <div className={styles.gridOverlay} />

      <Container className={styles.container}>
        {/* Main 2-Column Split: Fits completely inside the fold */}
        <div className={styles.mainGrid}>
          {/* Left Column: Focused Copy & Conversion */}
          <div className={styles.copy}>
            <div className={styles.eyebrowBadge}>
              <span className={styles.pulsingDot} aria-hidden="true" />
              <span className={styles.eyebrowText}>Assessoria Especializada em Saúde Suplementar</span>
            </div>

            <h1 id="home-title" className={styles.title}>
              <TypeReveal text="Seu plano de saúde." delay={320} interval={25} />{' '}
              <span className={styles.gradientHighlight}>
                <TypeReveal text="Uma escolha bem acompanhada." delay={840} interval={24} />
              </span>
            </h1>

            <p className={styles.description}>
              <TypeReveal
                text="Orientação especializada para você, sua família e sua empresa. Da análise técnica das operadoras ao acompanhamento contínuo no pós-venda."
                delay={1560}
                interval={7}
              />
            </p>

            <div className={styles.actions}>
              <ButtonLink href="#contato">
                <span>Fale com um especialista</span>
                <span className={styles.actionArrow} aria-hidden="true">↗</span>
              </ButtonLink>
              <Link className={styles.secondaryLink} href="#solucoes">
                <span>Conheça as soluções</span>
                <span className={styles.scrollIndicator} aria-hidden="true">↓</span>
              </Link>
            </div>

            {/* Compact Credibility Proof Strip */}
            <div className={styles.proofStrip}>
              <div className={styles.proofBadge}>
                <strong>10+</strong>
                <span>anos</span>
              </div>
              <div className={styles.proofText}>
                <p>Experiência dos profissionais em saúde suplementar.</p>
                <small>Alfenas e região • Sem custo adicional de consultoria</small>
              </div>
            </div>
          </div>

          {/* Right Column: Progressive 3D Monogram Assembly */}
          <div className={styles.visualCol}>
            <MonogramMotion />
          </div>
        </div>

        {/* Docked Solution Segmented Bar (Integrated above the fold) */}
        <nav className={styles.solutionBar} aria-label="Soluções por perfil">
          <div className={styles.solutionBarLabel}>
            <span className={styles.solutionDot} />
            <span>Encontre sua solução:</span>
          </div>
          <div className={styles.solutionItems}>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={'/' + service.slug}
                className={styles.solutionPill}
              >
                <div className={styles.solutionTexts}>
                  <strong className={styles.solutionName}>{service.label}</strong>
                  <span className={styles.solutionSub}>{service.description.slice(0, 52)}...</span>
                </div>
                <span className={styles.pillArrow} aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </nav>
      </Container>
    </section>
  );
}
