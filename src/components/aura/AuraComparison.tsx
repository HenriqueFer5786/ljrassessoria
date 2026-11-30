'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ScrollWordReveal } from '@/components/ui/ScrollWordReveal';

interface ComparisonItem {
  id: string;
  feature: string;
  ljr: string;
  others: string;
}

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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const comparisons: ComparisonItem[] = [
    {
      id: 'analise',
      feature: 'Análise de múltiplos planos',
      ljr: 'Estudo imparcial comparando todas as operadoras',
      others: 'Priorizam a operadora que paga maior comissão',
    },
    {
      id: 'custo',
      feature: 'Custo da consultoria',
      ljr: '100% gratuito (remuneração direta pelas operadoras)',
      others: 'Cobram taxas de adesão ou embutem sobrepreço',
    },
    {
      id: 'carencias',
      feature: 'Aproveitamento de carências',
      ljr: 'Portabilidade ativa e negociação de carência zero',
      others: 'Ignoram histórico anterior para fechar rápido',
    },
    {
      id: 'posvenda',
      feature: 'Suporte pós-contratação',
      ljr: 'Atendimento contínuo o ano todo para o RH e família',
      others: 'Desaparecem logo após a assinatura do contrato',
    },
    {
      id: 'reajustes',
      feature: 'Gestão de reajustes anuais',
      ljr: 'Auditoria técnica de sinistralidade e renegociação',
      others: 'Repassam o reajuste abusivo sem contestar',
    },
  ];

  return (
    <section ref={sectionRef} id="diferenciais" className="max-w-[1040px] mx-auto px-4 sm:px-6 py-14 sm:py-20 relative">
      {/* Subtle blur background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[500px] h-[350px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <span className="font-caveat text-xl sm:text-2xl text-[#ff5a3d] block mb-1">
          ( transparência absoluta )
        </span>

        <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-urbanist font-extrabold text-[#111111] tracking-tight leading-tight">
          <ScrollWordReveal
            text="LJR Assessoria vs. Corretoras Comuns"
            active={isVisible}
            startDelay={100}
            speed={35}
          />
        </h2>

        <p className="mt-2.5 text-[#666] font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          <ScrollWordReveal
            text="Entenda a diferença entre uma assessoria de saúde contínua e a venda transacional de balcão."
            active={isVisible}
            startDelay={250}
            speed={18}
          />
        </p>
      </div>

      {/* Modern Compact Comparison Container */}
      <div
        className={`relative bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-black/5 shadow-xl shadow-black/5 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.99]'
        }`}
      >
        {/* Subtle Watermark Monogram */}
        <div className="absolute -bottom-10 -right-10 w-60 h-60 opacity-[0.025] pointer-events-none select-none">
          <Image src="/images/brand/monograma-color.png" alt="" fill className="object-contain" />
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP VIEW (md and up) - Compact & Elegant */}
        {/* ========================================================================= */}
        <div className="hidden md:block">
          {/* Header Row */}
          <div className="grid grid-cols-12 items-center border-b border-black/5 bg-[#fafafa]">
            {/* Column 1: Criteria */}
            <div className="col-span-4 py-3.5 px-5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-black/40 font-bold block">
                Critério de Avaliação
              </span>
            </div>

            {/* Column 2: LJR Assessoria Header */}
            <div className="col-span-5 py-3.5 px-5 bg-gradient-to-b from-[#0a2019] to-[#061510] text-white relative rounded-t-xl border-t-2 border-emerald-400">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative w-5 h-5 shrink-0">
                    <Image src="/images/brand/monograma-white.png" alt="LJR" fill className="object-contain" />
                  </div>
                  <span className="font-urbanist font-extrabold text-sm sm:text-base tracking-wide text-white">
                    Com a LJR Assessoria
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold tracking-wider border border-emerald-400/30">
                  RECOMENDADO
                </span>
              </div>
            </div>

            {/* Column 3: Corretoras Tradicionais Header */}
            <div className="col-span-3 py-3.5 px-5 bg-black/[0.015]">
              <span className="font-urbanist font-bold text-xs sm:text-sm text-[#777]">
                Corretoras Tradicionais
              </span>
            </div>
          </div>

          {/* Compact Comparison Rows */}
          <div className="divide-y divide-black/[0.04]">
            {comparisons.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-12 items-center group transition-colors duration-150 hover:bg-emerald-50/20"
              >
                {/* Column 1: Feature */}
                <div className="col-span-4 py-3.5 px-5">
                  <h4 className="font-urbanist font-bold text-sm text-[#111111]">
                    {row.feature}
                  </h4>
                </div>

                {/* Column 2: LJR Column */}
                <div className="col-span-5 py-3.5 px-5 bg-emerald-500/[0.03] group-hover:bg-emerald-500/[0.06] border-x border-emerald-500/15 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-emerald-500/30">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-sans font-medium text-xs sm:text-[13px] text-emerald-950 leading-snug">
                      {row.ljr}
                    </span>
                  </div>
                </div>

                {/* Column 3: Corretoras Tradicionais */}
                <div className="col-span-3 py-3.5 px-5 bg-black/[0.01]">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0">
                      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <span className="font-sans text-xs text-[#777] leading-snug">
                      {row.others}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE VIEW - Compact Card Stack */}
        {/* ========================================================================= */}
        <div className="block md:hidden p-4 space-y-3">
          {comparisons.map((row) => (
            <div
              key={row.id}
              className="bg-white rounded-xl p-3.5 border border-black/5 shadow-sm space-y-2.5"
            >
              <h4 className="font-urbanist font-bold text-sm text-[#111111]">
                {row.feature}
              </h4>

              {/* LJR Highlight */}
              <div className="bg-[#081813] text-white p-3 rounded-lg border border-emerald-500/25 flex items-start gap-2">
                <span className="text-emerald-400 text-xs font-bold mt-0.5">✓</span>
                <div>
                  <span className="text-[10px] font-mono text-emerald-300 font-bold block uppercase tracking-wider mb-0.5">
                    LJR Assessoria
                  </span>
                  <p className="text-xs text-white/90 font-medium font-sans leading-snug">
                    {row.ljr}
                  </p>
                </div>
              </div>

              {/* Tradicionais */}
              <div className="bg-black/[0.03] p-2.5 rounded-lg flex items-start gap-2 text-[#777]">
                <span className="text-red-400 text-xs font-bold mt-0.5">✕</span>
                <div>
                  <span className="text-[10px] font-mono text-[#888] font-bold block uppercase tracking-wider mb-0.5">
                    Tradicionais
                  </span>
                  <p className="text-xs font-sans leading-snug">
                    {row.others}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ========================================================================= */}
        {/* Compact Bottom Footer Bar */}
        {/* ========================================================================= */}
        <div className="bg-[#fafafa] border-t border-black/5 py-3 px-5 sm:py-3.5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#666] font-sans text-center sm:text-left">
            Assessoria imparcial, sem custo de consultoria e suporte em carências.
          </p>

          <a
            href="#contato"
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#081813] hover:bg-black text-white font-sans font-semibold text-xs sm:text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow shrink-0 text-center flex items-center justify-center gap-1.5"
          >
            <span>Fazer Comparativo Gratuito</span>
            <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
