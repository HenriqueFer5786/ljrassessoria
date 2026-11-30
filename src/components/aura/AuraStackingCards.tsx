'use client';

import { ArrowDown, ArrowRight, Building2, Check, HeartPulse, ShieldCheck, UserRound, UsersRound } from 'lucide-react';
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
    },
  ];

export function AuraStackingCards() {
  return (
    <section id="solucoes" className={styles.section} aria-labelledby="solutions-title">
      <header className={styles.header}>
        <span className={styles.eyebrow}>Modalidades sob medida</span>
        <h2 id="solutions-title">Saúde para <span>cada momento.</span></h2>
        <p>Conheça as soluções da LJR para cada perfil de atendimento.</p>
      </header>

      <div className={styles.stackIntro} aria-hidden="true">
        <span>03 modalidades</span>
        <span>Explore ao rolar <ArrowDown size={15} strokeWidth={1.6} /></span>
      </div>

      <div className={styles.stack}>
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <article
              key={card.step}
              id={`solution-panel-${index}`}
              aria-labelledby={`solution-title-${index}`}
              data-theme={index === 1 ? 'orange' : 'green'}
              className={styles.panel}
            >
              <div className={styles.panelGrid}>
                <div className={styles.copy}>
                  <span className={styles.kicker}><i /> {card.badge}</span>
                  <h3 id={`solution-title-${index}`}>{card.title}</h3>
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
            </article>
          );
        })}
      </div>
    </section>
  );
}
