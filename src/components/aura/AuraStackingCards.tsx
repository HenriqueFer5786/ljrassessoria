'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, Building2, Check, HeartPulse, ShieldCheck, UserRound, UsersRound } from 'lucide-react';
import styles from './AuraStackingCards.module.css';

const cards = [
    {
      step: '01',
      name: 'Empresas',
      profile: 'Empresarial (PME ou MEI)',
      icon: Building2,
      detail: 'Gestão de benefícios',
      title: 'Planos Empresariais & PME',
      subtitle: 'A partir de 2 vidas (CNPJ ou MEI)',
      desc: 'Soluções sob medida para redução de sinistralidade, regras de coparticipação inteligente e suporte direto ao RH da sua empresa para inclusões, exclusões e faturamento.',
      benefits: ['Apoio contínuo ao setor de RH', 'Negociação técnica de reajustes anuais', 'Opções com e sem coparticipação', 'Rede credenciada regional e nacional'],
      badge: 'Redução de Custos',
      accentColor: '#0daa82',
    },
    {
      step: '02',
      name: 'Individual',
      profile: 'Individual ou Profissional Autônomo',
      icon: UserRound,
      detail: 'Liberdade de escolha',
      title: 'Planos Individuais & Autônomos',
      subtitle: 'Contratação por adesão ou individual',
      desc: 'Acesso às melhores tabelas de operadoras de saúde para profissionais liberais, autônomos e servidores, aproveitando carências já cumpridas em planos anteriores.',
      benefits: ['Portabilidade de carências', 'Valores otimizados por faixa etária', 'Ampla cobertura hospitalar e laboratorial', 'Sem taxas ocultas ou intermediários'],
      badge: 'Portabilidade Facilitada',
      accentColor: '#ff5a3d',
    },
    {
      step: '03',
      name: 'Famílias',
      profile: 'Familiar (Pais, Filhos e Cônjuge)',
      icon: UsersRound,
      detail: 'Proteção compartilhada',
      title: 'Planos Familiares',
      subtitle: 'Cuidado completo para todas as idades',
      desc: 'Proteção sob medida para você, seus filhos e pais. Escolha hospitais de urgência pediátrica e maternidade com o melhor custo-benefício para o orçamento da sua família.',
      benefits: ['Inclusão simplificada de dependentes', 'Telemedicina 24h sem custo adicional', 'Acompanhamento na autorização de exames', 'Central de atendimento humano local'],
      badge: 'Segurança Familiar',
      accentColor: '#34d399',
    },
  ];

export function AuraStackingCards() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = cards[active];

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % cards.length;
    else if (event.key === 'ArrowLeft') next = (index + cards.length - 1) % cards.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = cards.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="solucoes" className={styles.section} aria-labelledby="solutions-title">
      <header className={styles.header}>
        <span className={styles.eyebrow}>Modalidades sob medida</span>
        <h2 id="solutions-title">Saúde para <span>cada momento.</span></h2>
        <p>Escolha seu perfil e descubra como a LJR pode ajudar você.</p>
      </header>

      <div className={styles.tabs} role="tablist" aria-label="Modalidades de planos de saúde">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <button
              key={card.step}
              ref={(element) => { tabs.current[index] = element; }}
              type="button"
              id={`solution-tab-${index}`}
              role="tab"
              aria-selected={active === index}
              aria-controls={`solution-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => handleKeys(event, index)}
              className={styles.tab}
            >
              <Icon size={20} strokeWidth={1.65} aria-hidden="true" />
              <span>{card.name}</span>
              <span className={styles.tabNumber}>{card.step}</span>
            </button>
          );
        })}
      </div>

      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div
            key={card.step}
            id={`solution-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`solution-tab-${index}`}
            hidden={active !== index}
            data-theme={index === 1 ? 'orange' : 'green'}
            className={styles.panel}
          >
            {active === index && (
              <div className={styles.panelGrid}>
                <div className={styles.copy}>
                  <span className={styles.kicker}><i /> {selected.badge}</span>
                  <h3>{card.title}</h3>
                  <p className={styles.subtitle}>{card.subtitle}</p>
                  <p className={styles.description}>{card.desc}</p>
                  <ul className={styles.benefits}>
                    {card.benefits.map((benefit) => (
                      <li key={benefit}><Check size={15} strokeWidth={2} aria-hidden="true" /><span>{benefit}</span></li>
                    ))}
                  </ul>
                  <a href="#contato" className={styles.cta} onClick={() => window.dispatchEvent(new CustomEvent('ljr:select-profile', { detail: card.profile }))}>
                    Simular esta modalidade <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </div>

                <div className={styles.visual} aria-hidden="true">
                  <div className={styles.visualTop}><span>LJR / SOLUÇÕES</span><span>{card.step} — 03</span></div>
                  <div className={styles.scene}>
                    <div className={styles.ringOuter} />
                    <div className={styles.ringInner} />
                    <div className={styles.orbitDot} />
                    <div className={styles.mainTile}><Icon size={64} strokeWidth={1.25} /></div>
                    <div className={`${styles.satellite} ${styles.satelliteOne}`}><ShieldCheck size={23} strokeWidth={1.5} /></div>
                    <div className={`${styles.satellite} ${styles.satelliteTwo}`}><HeartPulse size={23} strokeWidth={1.5} /></div>
                  </div>
                  <div className={styles.visualBottom}><span>ESTRATÉGIA EM SAÚDE</span><strong>{card.detail}</strong></div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
