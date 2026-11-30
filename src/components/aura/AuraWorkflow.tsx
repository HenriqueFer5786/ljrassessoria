'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ClipboardList, Headset, ScanSearch, ShieldCheck } from 'lucide-react';
import styles from './AuraWorkflow.module.css';

const steps = [
  {
    title: 'Diagnóstico & Raio-X',
    label: 'Entender antes de escolher',
    desc: 'Análise minuciosa da sua fatura atual, carências acumuladas e histórico de utilização para identificar gargalos e cobranças indevidas.',
    icon: ScanSearch,
  },
  {
    title: 'Comparativo de Mercado',
    label: 'Comparar para decidir',
    desc: 'Cruzamento técnico de tabelas, redes de hospitais, laboratórios e condições comerciais entre as principais operadoras ativas na região.',
    icon: ClipboardList,
  },
  {
    title: 'Transição com Carências Avaliadas',
    label: 'Mudar com segurança',
    desc: 'Orientações para migração ou contratação, avaliando o aproveitamento das carências já cumpridas conforme as condições aplicáveis.',
    icon: ShieldCheck,
  },
  {
    title: 'Acompanhamento & Pós-Venda',
    label: 'Cuidar depois da contratação',
    desc: 'Nosso time permanece com você durante todo o ano para suporte em autorizações, inclusões e renegociação ativa de reajustes.',
    icon: Headset,
  },
] as const;

function stepNumber(index: number) {
  return String(index + 1).padStart(2, '0');
}

const AUTOPLAY_MS = 5000;

function WorkflowGlyph({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {index === 0 && (
        <>
          <rect x="23" y="16" width="34" height="48" rx="7" opacity=".45" />
          <path d="M29 28h17M29 35h12M29 42h10" opacity=".65" />
          <g className={styles.glyphDraw}><circle cx="48" cy="45" r="11" /><path d="m56 53 8 8" /></g>
          <path className={styles.scanBeam} d="M19 31h42" stroke="#84f3c8" strokeWidth="2" />
          <path d="M14 25v-5a4 4 0 0 1 4-4h5M57 16h5a4 4 0 0 1 4 4v5M66 55v5a4 4 0 0 1-4 4h-5M23 64h-5a4 4 0 0 1-4-4v-5" opacity=".65" />
        </>
      )}
      {index === 1 && (
        <>
          <path d="M17 19v42h47" opacity=".55" />
          <g stroke="#9cf4d1">
            <rect className={styles.barOne} x="24" y="43" width="8" height="18" rx="2" fill="currentColor" fillOpacity=".14" />
            <rect className={styles.barTwo} x="37" y="32" width="8" height="29" rx="2" fill="currentColor" fillOpacity=".14" />
            <rect className={styles.barThree} x="50" y="21" width="8" height="40" rx="2" fill="currentColor" fillOpacity=".14" />
          </g>
          <path className={styles.glyphDraw} d="m22 34 13-9 8 2 17-13m-9 0h9v9" />
        </>
      )}
      {index === 2 && (
        <>
          <path d="M40 12c8 6 16 9 23 10v17c0 15-9 24-23 30-14-6-23-15-23-30V22c7-1 15-4 23-10Z" opacity=".35" />
          <path className={styles.glyphDraw} d="M40 18c6 4 12 7 17 8v13c0 11-6 18-17 24-11-6-17-13-17-24V26c5-1 11-4 17-8Z" />
          <path className={styles.checkDraw} d="m32 40 6 6 12-13" stroke="#a0f8d5" strokeWidth="2.8" />
        </>
      )}
      {index === 3 && (
        <>
          <path className={styles.glyphDraw} d="M19 43v-7a21 21 0 0 1 42 0v7M61 50v5a8 8 0 0 1-8 8H43" />
          <rect x="14" y="38" width="11" height="16" rx="5" fill="currentColor" fillOpacity=".12" />
          <rect x="55" y="38" width="11" height="16" rx="5" fill="currentColor" fillOpacity=".12" />
          <rect x="35" y="60" width="11" height="6" rx="3" fill="currentColor" fillOpacity=".2" />
          <g stroke="#9cf4d1" strokeWidth="2.2">
            <path className={styles.waveOne} d="M34 38v6" />
            <path className={styles.waveTwo} d="M40 33v16" />
            <path className={styles.waveThree} d="M46 38v6" />
          </g>
        </>
      )}
    </svg>
  );
}

export function AuraWorkflow() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [selection, setSelection] = useState({ index: 0, cycle: 0 });
  const active = selection.index;
  const current = steps[active];
  const running = visible && pageVisible && motionAllowed;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      setEntered(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setEntered(true);
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setMotionAllowed(!query.matches);
    const syncPage = () => setPageVisible(!document.hidden);
    syncMotion();
    syncPage();
    query.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncPage);
    return () => {
      query.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncPage);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setSelection(previous => ({
        index: (previous.index + 1) % steps.length,
        cycle: previous.cycle + 1,
      }));
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [running, selection]);

  return (
    <section ref={sectionRef} id="processo" aria-labelledby="workflow-title" className={styles.section} data-visible={entered} data-running={running} style={{ '--cycle-duration': `${AUTOPLAY_MS}ms` } as CSSProperties}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}><span /> Método transparente</span>
          <h2 id="workflow-title" className={styles.title}>
            Como funciona a <span>assessoria LJR.</span>
          </h2>
        </div>
        <p className={styles.intro}>
          Do primeiro contato até o pós-venda contínuo, você conta com um parceiro técnico dedicado.
        </p>
      </header>

      <div className={styles.layout}>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.visualHeader}>
            <span className={styles.visualLabel}><i /> A jornada LJR</span>
            <span className={styles.counter}>{stepNumber(active)} <span>/ 04</span></span>
          </div>

          <div className={styles.stage}>
            <div className={styles.orbit} />
            <div className={styles.innerOrbit} />
            <div className={styles.iconTile} key={selection.cycle}>
              <WorkflowGlyph index={active} />
            </div>
          </div>

          <div className={styles.visualFooter}>
            <div className={styles.stageText} key={current.label}>
              <p>{current.label}</p>
            </div>
            <div className={styles.progress} key={`${selection.cycle}-${running}`}>
              {steps.map((step, index) => (
                <span key={step.title} data-filled={index < active} data-current={index === active} />
              ))}
            </div>
          </div>
        </div>

        <ol className={styles.timeline} aria-label="Etapas da assessoria">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const selected = active === index;
            return (
              <li key={step.title} className={styles.item} data-selected={selected} data-complete={index < active}>
                <button
                  type="button"
                  className={styles.step}
                  aria-pressed={selected}
                  onClick={() => setSelection(previous => ({ index, cycle: previous.cycle + 1 }))}
                >
                  <span className={styles.stepMarker} aria-hidden="true">
                    <Icon size={17} strokeWidth={1.7} />
                  </span>
                  <span className={styles.stepBody}>
                    <span className={styles.stepHeading}>
                      <span className={styles.stepIndex}>{stepNumber(index)}</span>
                      <span className={styles.stepTitle}>{step.title}</span>
                    </span>
                    <span className={styles.stepDescription}>{step.desc}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
