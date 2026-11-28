'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ScrollWordReveal } from '@/components/ui/ScrollWordReveal';

export function AuraComparison() {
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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const comparisons = [
    {
      feature: 'Análise de múltiplos planos',
      ljr: 'Estudo imparcial comparando todas as operadoras',
      others: 'Priorizam a operadora que paga maior comissão',
    },
    {
      feature: 'Custo da consultoria',
      ljr: '100% gratuito (remuneração via operadoras)',
      others: 'Cobram taxas ou embutem sobrepreço',
    },
    {
      feature: 'Aproveitamento de carências',
      ljr: 'Portabilidade ativa e negociação de carência zero',
      others: 'Ignoram histórico anterior para fechar rápido',
    },
    {
      feature: 'Suporte pós-contratação',
      ljr: 'Atendimento contínuo o ano todo para o RH e família',
      others: 'Desaparecem logo após a assinatura do contrato',
    },
    {
      feature: 'Gestão de reajustes anuais',
      ljr: 'Auditoria técnica de sinistralidade e renegociação',
      others: 'Repassam o reajuste abusivo sem contestar',
    },
  ];

  return (
    <section ref={sectionRef} className="max-w-[1240px] mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span
          className={`font-caveat text-2xl text-[#ff5a3d] block mb-2 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          ( transparência absoluta )
        </span>
        <h2 className="text-3xl sm:text-5xl font-urbanist font-extrabold text-[#111111] tracking-tight">
          <ScrollWordReveal
            text="LJR Assessoria vs. Corretoras Comuns"
            active={isVisible}
            startDelay={150}
            speed={40}
          />
        </h2>
        <p className="mt-4 text-[#666] font-sans text-base sm:text-lg">
          <ScrollWordReveal
            text="Entenda a diferença entre uma assessoria de saúde contínua e a venda transacional de balcão."
            active={isVisible}
            startDelay={350}
            speed={20}
          />
        </p>
      </div>

      <div
        className={`overflow-x-auto transition-all duration-700 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-sm'
        }`}
      >
        <table className="w-full text-left border-collapse bg-white rounded-3xl overflow-hidden shadow-xl border border-black/5">
          <thead>
            <tr className="border-b border-black/10 bg-[#081813] text-white">
              <th className="py-5 px-6 font-urbanist font-bold text-base sm:text-lg">Critério de Avaliação</th>
              <th className="py-5 px-6 font-urbanist font-bold text-base sm:text-lg text-emerald-400 bg-[#0d221b]">
                ✦ Com a LJR Assessoria
              </th>
              <th className="py-5 px-6 font-urbanist font-bold text-base sm:text-lg text-white/50">
                Corretoras Tradicionais
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 font-sans text-sm sm:text-base">
            {comparisons.map((row, idx) => (
              <tr key={idx} className="hover:bg-black/[0.02] transition-colors group">
                <td className="py-4 px-6 font-semibold text-[#111111]">{row.feature}</td>
                <td className="py-4 px-6 font-medium text-emerald-800 bg-emerald-50/50 group-hover:bg-emerald-50 transition-colors">
                  <span className="inline-block mr-2 text-emerald-600 font-bold transition-transform group-hover:scale-125">✓</span>
                  {row.ljr}
                </td>
                <td className="py-4 px-6 text-[#777]">
                  <span className="inline-block mr-2 text-red-400 font-bold">✕</span>
                  {row.others}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
