'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ScrollWordReveal } from '@/components/ui/ScrollWordReveal';

interface ComparisonItem {
  id: string;
  category: string;
  icon: string;
  feature: string;
  featureDetail: string;
  ljr: string;
  ljrHighlight: string;
  others: string;
  othersDetail: string;
}

export function AuraComparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | string>('all');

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
      category: 'Imparcialidade',
      icon: '⚖️',
      feature: 'Análise de múltiplos planos',
      featureDetail: 'Comparativo técnico entre as principais operadoras do mercado',
      ljr: 'Estudo imparcial comparando todas as operadoras',
      ljrHighlight: 'Foco 100% no interesse do cliente e na melhor rede médica',
      others: 'Priorizam a operadora que paga maior comissão',
      othersDetail: 'Indicação enviesada sem auditoria de cobertura real',
    },
    {
      id: 'custo',
      category: 'Investimento',
      icon: '💎',
      feature: 'Custo da consultoria',
      featureDetail: 'Valores cobrados pela análise técnica e montagem do plano',
      ljr: '100% gratuito (remuneração direta pelas operadoras)',
      ljrHighlight: 'Sem custos adicionais ou taxas embutidas no boleto',
      others: 'Cobram taxas de adesão ou embutem sobrepreço',
      othersDetail: 'Cobranças ocultas ou mensalidades de intermediação',
    },
    {
      id: 'carencias',
      category: 'Carências & Prazos',
      icon: '⚡',
      feature: 'Aproveitamento de carências',
      featureDetail: 'Regras da ANS para migração sem cumprir novos prazos',
      ljr: 'Portabilidade ativa e negociação de carência zero',
      ljrHighlight: 'Transição suave sem desamparo de cobertura médica',
      others: 'Ignoram histórico anterior para fechar rápido',
      othersDetail: 'Forçam novo contrato sem analisar direitos adquiridos',
    },
    {
      id: 'posvenda',
      category: 'Acompanhamento',
      icon: '🤝',
      feature: 'Suporte pós-contratação',
      featureDetail: 'Atendimento contínuo após a assinatura do contrato',
      ljr: 'Atendimento contínuo o ano todo para o RH e família',
      ljrHighlight: 'Canal direto no WhatsApp para dúvidas, reembolsos e guias',
      others: 'Desaparecem logo após a assinatura do contrato',
      othersDetail: 'Deixam o cliente abandonado com o SAC das operadoras',
    },
    {
      id: 'reajustes',
      category: 'Controle Financeiro',
      icon: '🛡️',
      feature: 'Gestão de reajustes anuais',
      featureDetail: 'Auditoria técnica de sinistralidade e inflação médica (VCMH)',
      ljr: 'Auditoria técnica de sinistralidade e renegociação',
      ljrHighlight: 'Defesa ativa do cliente contra reajustes abusivos',
      others: 'Repassam o reajuste abusivo sem contestar',
      othersDetail: 'Nenhuma análise pericial ou negociação de taxa',
    },
  ];

  return (
    <section ref={sectionRef} id="diferenciais" className="max-w-[1240px] mx-auto px-4 sm:px-6 py-20 sm:py-28 relative">
      {/* Decorative subtle background blur lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-xs font-mono font-bold uppercase tracking-wider mb-3">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Transparência Absoluta
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-urbanist font-extrabold text-[#111111] tracking-tight leading-[1.1]">
          <ScrollWordReveal
            text="LJR Assessoria vs. Corretoras Comuns"
            active={isVisible}
            startDelay={100}
            speed={35}
          />
        </h2>

        <p className="mt-4 text-[#555] font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          <ScrollWordReveal
            text="Entenda por que a assessoria técnica consultiva protege seu orçamento e garante que sua família e empresa nunca fiquem desamparadas."
            active={isVisible}
            startDelay={300}
            speed={18}
          />
        </p>
      </div>

      {/* Modern Luxury Comparison Container */}
      <div
        className={`relative bg-white/95 backdrop-blur-2xl rounded-[32px] sm:rounded-[40px] border border-black/5 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.08)] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-[0.98]'
        }`}
      >
        {/* Subtle Watermark Monogram */}
        <div className="absolute -bottom-16 -right-16 w-80 h-80 opacity-[0.03] pointer-events-none select-none">
          <Image src="/images/brand/monograma-color.png" alt="" fill className="object-contain" />
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP MATRIX VIEW (md and up) */}
        {/* ========================================================================= */}
        <div className="hidden md:block">
          {/* Header Row */}
          <div className="grid grid-cols-12 items-stretch border-b border-black/5 bg-[#fafafa]">
            {/* Column 1: Criteria Header */}
            <div className="col-span-4 p-6 lg:p-7 flex flex-col justify-end">
              <span className="text-[11px] font-mono uppercase tracking-widest text-black/40 font-bold mb-1">
                Análise Comparativa
              </span>
              <h3 className="font-urbanist font-extrabold text-xl text-[#111111]">
                Critérios Fundamentais
              </h3>
            </div>

            {/* Column 2: LJR Assessoria (Elevated Column Header) */}
            <div className="col-span-5 p-6 lg:p-7 bg-gradient-to-b from-[#0a2019] via-[#081a14] to-[#061510] text-white relative rounded-t-3xl shadow-lg border-t-2 border-emerald-400">
              {/* Glow Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-7 h-7 shrink-0">
                    <Image src="/images/brand/monograma-white.png" alt="LJR" fill className="object-contain" />
                  </div>
                  <span className="font-urbanist font-extrabold text-lg tracking-wide text-white">
                    LJR Assessoria
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-mono font-bold tracking-wide border border-emerald-400/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  RECOMENDADO
                </span>
              </div>
              <p className="text-white/60 text-xs font-sans">
                Consultoria técnica independente com pós-venda contínuo
              </p>
            </div>

            {/* Column 3: Corretoras Tradicionais Header */}
            <div className="col-span-3 p-6 lg:p-7 flex flex-col justify-end bg-black/[0.02]">
              <span className="text-[11px] font-mono uppercase tracking-widest text-black/40 font-bold mb-1">
                Mercado Comum
              </span>
              <h3 className="font-urbanist font-bold text-lg text-[#666]">
                Corretoras Tradicionais
              </h3>
              <p className="text-black/40 text-xs font-sans">
                Modelo de corretagem pontual e transacional
              </p>
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="divide-y divide-black/[0.04]">
            {comparisons.map((row, idx) => (
              <div
                key={row.id}
                className="grid grid-cols-12 items-center group transition-colors duration-200 hover:bg-emerald-50/20"
              >
                {/* Column 1: Feature Title & Detail */}
                <div className="col-span-4 p-6 lg:p-7">
                  <div className="flex items-start gap-3">
                    <span className="text-xl p-2 rounded-xl bg-black/[0.03] group-hover:bg-emerald-100/50 transition-colors shrink-0">
                      {row.icon}
                    </span>
                    <div>
                      <h4 className="font-urbanist font-bold text-base text-[#111111] group-hover:text-emerald-950 transition-colors">
                        {row.feature}
                      </h4>
                      <p className="text-xs text-[#777] mt-1 font-sans leading-relaxed">
                        {row.featureDetail}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column 2: LJR Column (Highlighted with Emerald Accents) */}
                <div className="col-span-5 p-6 lg:p-7 bg-emerald-500/[0.03] group-hover:bg-emerald-500/[0.07] border-x border-emerald-500/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-emerald-500/40 group-hover:scale-110 transition-transform mt-0.5">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-sans font-bold text-sm lg:text-[15px] text-emerald-950 leading-snug">
                        {row.ljr}
                      </p>
                      <p className="text-xs text-emerald-800/80 font-sans mt-1">
                        ✦ {row.ljrHighlight}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column 3: Corretoras Tradicionais (Muted Tone) */}
                <div className="col-span-3 p-6 lg:p-7 bg-black/[0.01]">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-sans text-sm text-[#666] leading-snug">
                        {row.others}
                      </p>
                      <p className="text-[11px] text-[#999] font-sans mt-0.5">
                        {row.othersDetail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE CARDS VIEW (Clean, Native-Feel Card Stack on Small Screens) */}
        {/* ========================================================================= */}
        <div className="block md:hidden p-4 sm:p-6 space-y-4">
          {comparisons.map((row) => (
            <div
              key={row.id}
              className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm space-y-4"
            >
              {/* Feature Header */}
              <div className="flex items-center gap-2.5 pb-2 border-b border-black/5">
                <span className="text-xl">{row.icon}</span>
                <div>
                  <h4 className="font-urbanist font-bold text-base text-[#111111]">
                    {row.feature}
                  </h4>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-black/40 font-semibold">
                    {row.category}
                  </span>
                </div>
              </div>

              {/* LJR Assessoria Card Highlight */}
              <div className="bg-gradient-to-br from-[#0c281f] to-[#061812] text-white p-4 rounded-xl border border-emerald-500/30 shadow-md relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <div className="relative w-4 h-4 shrink-0">
                      <Image src="/images/brand/monograma-white.png" alt="LJR" fill className="object-contain" />
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wide">
                      Com a LJR Assessoria
                    </span>
                  </div>
                  <span className="text-[10px] font-mono bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                    ✓ Vantagem
                  </span>
                </div>
                <p className="font-sans font-semibold text-sm text-white leading-snug">
                  {row.ljr}
                </p>
                <p className="text-xs text-emerald-300/80 mt-1 font-sans">
                  ✦ {row.ljrHighlight}
                </p>
              </div>

              {/* Corretoras Tradicionais Box */}
              <div className="bg-black/[0.03] p-3.5 rounded-xl border border-black/5 flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#888] font-bold block mb-0.5">
                    Corretoras Tradicionais
                  </span>
                  <p className="text-xs text-[#666] font-sans leading-relaxed">
                    {row.others}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ========================================================================= */}
        {/* Bottom Action Footer Bar */}
        {/* ========================================================================= */}
        <div className="bg-[#fafafa] border-t border-black/5 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-600 font-bold">
              🛡️
            </div>
            <div>
              <p className="font-urbanist font-bold text-[#111111] text-base">
                Precisa de auxílio para cotar ou trocar seu plano sem perder carências?
              </p>
              <p className="text-xs text-[#666] font-sans">
                Atendimento 100% humanizado e sem custo de consultoria para empresas e famílias.
              </p>
            </div>
          </div>

          <a
            href="#contato"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#081813] hover:bg-black text-white font-sans font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-black/10 shrink-0 text-center flex items-center justify-center gap-2 group"
          >
            <span>Fazer Comparativo Gratuito</span>
            <svg
              className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
