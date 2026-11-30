'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ScrollWordReveal } from '@/components/ui/ScrollWordReveal';

export function AuraStackingCards() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cards = [
    {
      step: '01',
      title: 'Planos Empresariais & PME',
      subtitle: 'A partir de 2 vidas (CNPJ ou MEI)',
      desc: 'Soluções sob medida para redução de sinistralidade, regras de coparticipação inteligente e suporte direto ao RH da sua empresa para inclusões, exclusões e faturamento.',
      benefits: ['Apoio contínuo ao setor de RH', 'Negociação técnica de reajustes anuais', 'Opções com e sem coparticipação', 'Rede credenciada regional e nacional'],
      badge: 'Redução de Custos',
      bgGradient: 'from-[#0b1d16] to-[#050f0b]',
      accentColor: '#0daa82',
    },
    {
      step: '02',
      title: 'Planos Individuais & Autônomos',
      subtitle: 'Contratação por adesão ou individual',
      desc: 'Acesso às melhores tabelas de operadoras de saúde para profissionais liberais, autônomos e servidores, aproveitando carências já cumpridas em planos anteriores.',
      benefits: ['Portabilidade de carências', 'Valores otimizados por faixa etária', 'Ampla cobertura hospitalar e laboratorial', 'Sem taxas ocultas ou intermediários'],
      badge: 'Portabilidade Facilitada',
      bgGradient: 'from-[#171717] to-[#0a0a0a]',
      accentColor: '#ff5a3d',
    },
    {
      step: '03',
      title: 'Planos Familiares',
      subtitle: 'Cuidado completo para todas as idades',
      desc: 'Proteção sob medida para você, seus filhos e pais. Escolha hospitais de urgência pediátrica e maternidade com o melhor custo-benefício para o orçamento da sua família.',
      benefits: ['Inclusão simplificada de dependentes', 'Telemedicina 24h sem custo adicional', 'Acompanhamento na autorização de exames', 'Central de atendimento humano local'],
      badge: 'Segurança Familiar',
      bgGradient: 'from-[#081813] to-[#030a08]',
      accentColor: '#34d399',
    },
  ];

  return (
    <section ref={sectionRef} id="solucoes" className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span
          className={`font-caveat text-2xl text-[#ff5a3d] block mb-2 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          ( modalidades sob medida )
        </span>
        <h2 className="text-3xl sm:text-5xl font-urbanist font-extrabold text-[#111111] tracking-tight">
          <ScrollWordReveal
            text="Nossas Soluções em Saúde"
            active={isVisible}
            startDelay={150}
            speed={40}
          />
        </h2>
        <p className="mt-4 text-[#666] font-sans text-base sm:text-lg">
          <ScrollWordReveal
            text="Cada perfil exige uma estratégia diferente. Conheça as principais modalidades atendidas pela LJR."
            active={isVisible}
            startDelay={350}
            speed={20}
          />
        </p>
      </div>

      {/* Stacking cards container */}
      <div className="space-y-8">
        {cards.map((c, i) => (
          <div
            key={i}
            className={`sticky top-24 rounded-[32px] p-5 sm:p-12 text-white shadow-2xl bg-gradient-to-br ${c.bgGradient} border border-white/10 transition-all duration-700 hover:scale-[1.01]`}
            style={{
              zIndex: 10 + i,
            }}
          >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/10">
                    ETAPA {c.step}
                  </span>
                  <span
                    className="text-xs font-mono font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${c.accentColor}20`, color: c.accentColor }}
                  >
                    {c.badge}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-urbanist font-bold tracking-tight text-white mb-2">
                  <ScrollWordReveal
                    text={c.title}
                    active={isVisible}
                    startDelay={500 + i * 200}
                    speed={35}
                  />
                </h3>
                <p className="text-sm sm:text-base text-white/60 font-sans mb-4">
                  {c.subtitle}
                </p>
                <p className="text-base text-white/80 font-sans leading-relaxed mb-6">
                  {c.desc}
                </p>

                <div className="grid sm:grid-cols-2 gap-3 text-sm text-white/90">
                  {c.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-2 group/item">
                      <span className="transition-transform duration-300 group-hover/item:scale-125" style={{ color: c.accentColor }}>✓</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="shrink-0 w-full lg:w-auto">
                <a
                  href="#contato"
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-sans font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl text-white"
                  style={{
                    backgroundColor: c.accentColor,
                    boxShadow: `0 10px 25px -5px ${c.accentColor}40`,
                  }}
                >
                  <span>Simular esta Modalidade</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
