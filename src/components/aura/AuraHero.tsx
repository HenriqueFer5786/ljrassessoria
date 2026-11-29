'use client';

import React from 'react';
import Image from 'next/image';
import { TypeReveal } from '@/components/ui/TypeReveal';
import { AuraLogoAssembly } from '@/components/aura/AuraLogoAssembly';

export function AuraHero() {
  return (
    <>
      {/* Status Badge */}
      <div className="relative z-30 flex justify-center -mb-4 mt-24 sm:mt-28 px-4">
        <div className="bg-[#0a0a0a] text-white text-xs font-medium pl-2.5 pr-4 py-1.5 rounded-full flex items-center gap-2.5 shadow-xl shadow-black/20 font-sans border border-white/10 animate-fade-in">
          <div className="relative w-5 h-5 shrink-0">
            <Image
              src="/images/brand/monograma-color.png"
              alt="LJR"
              fill
              className="object-contain"
            />
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)] animate-pulse"></span>
          <span>Assessoria Especializada em Saúde Suplementar • Alfenas e Região</span>
        </div>
      </div>

      {/* Hero Content */}
      <section className="relative max-w-[1440px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12 text-center">
        {/* Floating Logo Assembly on the Left (from Slide 05 Brand Experience) */}
        <div className="hidden xl:flex absolute left-4 2xl:left-10 top-1/2 -translate-y-1/2 z-20 flex-col items-center pointer-events-auto">
          <AuraLogoAssembly size={240} showOrbits={true} showCaption={true} />
        </div>

        {/* Medium-large screens */}
        <div className="hidden lg:flex xl:hidden absolute left-2 top-1/2 -translate-y-1/2 z-20 flex-col items-center pointer-events-auto">
          <AuraLogoAssembly size={180} showOrbits={true} showCaption={false} />
        </div>

        {/* Mobile / Tablet centered preview */}
        <div className="flex lg:hidden justify-center mb-6 pointer-events-auto">
          <AuraLogoAssembly size={150} showOrbits={false} showCaption={true} />
        </div>

        {/* Social Trust Bar with Brand Monogram */}
        <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in">
          <div className="flex -space-x-1.5 items-center">
            <div className="w-8 h-8 rounded-full border-2 border-[#ececea] bg-white p-1 shadow-sm relative">
              <Image src="/images/brand/monograma-color.png" alt="LJR" fill className="object-contain p-0.5" />
            </div>
            <div className="w-8 h-8 rounded-full border-2 border-[#ececea] bg-[#004b38] text-white font-bold text-xs flex items-center justify-center shadow-sm font-urbanist">
              10+
            </div>
            <div className="w-8 h-8 rounded-full border-2 border-[#ececea] bg-[#ff5a3d] text-white font-bold text-xs flex items-center justify-center shadow-sm">
              ★
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#6f6f6f] font-sans font-medium">
            Mais de <strong className="text-[#111111] font-semibold">+10 anos de experiência</strong> cuidando de você e da sua empresa.
          </p>
        </div>

        {/* Giant Dynamic Headline with Letter-by-Letter Typing Animation */}
        <div className="max-w-5xl mx-auto">
          <h1 className="font-semibold tracking-tight leading-[0.98]">
            <span className="block text-[2.75rem] sm:text-7xl lg:text-[5.2rem] font-urbanist font-semibold tracking-tight">
              <TypeReveal text="Seu" delay={120} interval={35} />{' '}
              <span
                className="inline-flex align-middle items-center justify-center px-4 h-9 sm:h-12 lg:h-14 rounded-full mx-1.5 overflow-hidden relative -translate-y-1 shadow-lg shadow-[#ff5a3d]/25 animate-pop-in"
                style={{ background: 'linear-gradient(135deg, #ff5a3d, #c22f16)' }}
              >
                <span className="text-white text-xs sm:text-sm font-semibold tracking-wider font-mono">
                  LJR.ASSESSORIA
                </span>
              </span>{' '}
              <span className="text-[#ff5a3d] font-urbanist font-semibold tracking-tight">
                <TypeReveal text="Plano de Saúde" delay={600} interval={30} />
              </span>
            </span>

            <span className="block text-[2.75rem] sm:text-7xl lg:text-[5.2rem] mt-1 font-urbanist font-semibold tracking-tight">
              <span className="text-[#9a9a9a] font-urbanist font-semibold tracking-tight">
                <TypeReveal text="com" delay={1150} interval={30} />
              </span>{' '}
              <TypeReveal text="Escolha Consciente" delay={1280} interval={28} />
            </span>

            <span className="block text-[2.75rem] sm:text-7xl lg:text-[5.2rem] mt-1 font-urbanist font-semibold tracking-tight">
              <span className="text-[#9a9a9a] font-urbanist font-semibold tracking-tight">
                <TypeReveal text="e" delay={1850} interval={30} />
              </span>{' '}
              <TypeReveal text="Pós-Venda Ativo" delay={1950} interval={28} />
            </span>
          </h1>

          <p className="mt-8 text-base sm:text-lg text-[#6f6f6f] max-w-xl mx-auto leading-relaxed font-sans">
            <TypeReveal
              text="Orientação especializada para empresas, pessoas e famílias. Da análise técnica de carências e redes ao acompanhamento contínuo após a contratação."
              delay={2450}
              interval={8}
            />
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 animate-fade-in-delayed">
            <a
              href="#contato"
              className="group bg-[#111111] text-white text-sm font-medium px-7 py-3.5 rounded-full shadow-xl shadow-black/25 flex items-center gap-2 hover:bg-black transition-all duration-300 hover:scale-105 active:scale-95 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#ff5a3d]/40 font-sans"
            >
              <span>Solicitar Atendimento Gratuito</span>
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href="#solucoes"
              className="text-sm font-medium text-[#111] bg-white/70 px-6 py-3.5 rounded-full hover:bg-white transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-black/10 font-sans border border-black/5"
            >
              Conhecer as Soluções
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
