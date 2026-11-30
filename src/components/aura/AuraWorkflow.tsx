'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ClipboardList, Headset, ScanSearch, ShieldCheck } from 'lucide-react';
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

export function AuraWorkflow() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const current = steps[active];
  const ActiveIcon = current.icon;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="processo" aria-labelledby="workflow-title" className={styles.section} data-visible={visible}>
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
            <div className={styles.orbitOuter} />
            <div className={styles.orbitInner} />
            <div className={styles.axisHorizontal} />
            <div className={styles.axisVertical} />
            <span className={styles.coordinate}>LJR / {stepNumber(active)}</span>
            <div className={styles.iconTile} key={current.title}>
              <ActiveIcon size={68} strokeWidth={1.25} />
            </div>
          </div>

          <div className={styles.visualFooter}>
            <div className={styles.stageText} key={current.label}>
              <span className={styles.stageLabel}>Etapa {stepNumber(active)}</span>
              <p>{current.label}</p>
            </div>
            <div className={styles.progress}>
              {steps.map((step, index) => (
                <span key={step.title} data-filled={index <= active} data-current={index === active} />
              ))}
            </div>
          </div>
        </div>

        <ol className={styles.timeline} aria-label="Etapas da assessoria">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const selected = active === index;
            return (
              <li key={step.title} className={styles.item} data-selected={selected}>
                <button
                  type="button"
                  className={styles.step}
                  aria-pressed={selected}
                  onClick={() => setActive(index)}
                >
                  <span className={styles.stepMarker} aria-hidden="true">
                    <Icon size={21} strokeWidth={1.7} />
                  </span>
                  <span className={styles.stepBody}>
                    <span className={styles.stepIndex}>Etapa {stepNumber(index)}</span>
                    <span className={styles.stepTitle}>{step.title}</span>
                    <span className={styles.stepDescription}>{step.desc}</span>
                  </span>
                  <ArrowUpRight className={styles.arrow} size={19} strokeWidth={1.7} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
