'use client';

import React from 'react';
import Image from 'next/image';
import { TypeReveal } from '@/components/ui/TypeReveal';
import { AuraLogoAssembly } from '@/components/aura/AuraLogoAssembly';

export function AuraHero() {
  return (
    <>
      {/* Top Status Badge */}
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

      {/* Hero Content Section */}
      <section className="relative max-w-[1440px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12 flex flex-col items-center justify-center text-center">
        {/* Social Trust Bar with Brand Monogram */}
        <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8 animate-fade-in">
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

        {/* Centralized Animated Monogram Assembly (Slide 05 - Brand Experience) */}
        <div className="flex justify-center items-center mb-6 sm:mb-8">
          <AuraLogoAssembly size={210} showOrbits={true} />
        </div>

        {/* Giant Dynamic Headline with Letter-by-Letter Typing Animation */}
        <div className="max-w-6xl mx-auto w-full">
          <h1 className="font-semibold tracking-tight leading-[0.96]">
            <span className="block text-[3.25rem] sm:text-7xl md:text-8xl lg:text-[6.2rem] xl:text-[7rem] font-urbanist font-semibold tracking-tight">
              <TypeReveal text="Seu" delay={120} interval={35} />{' '}
              <span
                className="inline-flex align-middle items-center justify-center px-4 sm:px-6 h-10 sm:h-14 lg:h-16 rounded-full mx-1 sm:mx-2 overflow-hidden relative -translate-y-1 shadow-lg shadow-[#ff5a3d]/25 animate-pop-in"
                style={{ background: 'linear-gradient(135deg, #ff5a3d, #c22f16)' }}
              >
                <span className="text-white text-xs sm:text-sm lg:text-base font-semibold tracking-wider font-mono">
                  LJR.ASSESSORIA
                </span>
              </span>{' '}
              <span className="text-[#ff5a3d] font-urbanist font-semibold tracking-tight">
                <TypeReveal text="Plano de Saúde" delay={600} interval={30} />
              </span>
            </span>

            <span className="block text-[3.25rem] sm:text-7xl md:text-8xl lg:text-[6.2rem] xl:text-[7rem] mt-2 font-urbanist font-semibold tracking-tight">
              <span className="text-[#9a9a9a] font-urbanist font-semibold tracking-tight">
                <TypeReveal text="com" delay={1150} interval={30} />
              </span>{' '}
              <TypeReveal text="Escolha Consciente" delay={1280} interval={28} />
            </span>

            <span className="block text-[3.25rem] sm:text-7xl md:text-8xl lg:text-[6.2rem] xl:text-[7rem] mt-2 font-urbanist font-semibold tracking-tight">
              <span className="text-[#9a9a9a] font-urbanist font-semibold tracking-tight">
                <TypeReveal text="e" delay={1850} interval={30} />
              </span>{' '}
              <TypeReveal text="Pós-Venda Ativo" delay={1950} interval={28} />
            </span>
          </h1>

          <p className="mt-8 sm:mt-10 text-base sm:text-xl text-[#6f6f6f] max-w-2xl mx-auto leading-relaxed font-sans">
            <TypeReveal
              text="Orientação especializada para empresas, pessoas e famílias. Da análise técnica de carências e redes ao acompanhamento contínuo após a contratação."
              delay={2450}
              interval={8}
            />
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 animate-fade-in-delayed">
            <a
              href="#contato"
              className="group bg-[#111111] text-white text-sm sm:text-base font-medium px-8 py-4 rounded-full shadow-xl shadow-black/25 flex items-center gap-2 hover:bg-black transition-all duration-300 hover:scale-105 active:scale-95 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#ff5a3d]/40 font-sans"
            >
              <span>Solicitar Atendimento Gratuito</span>
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href="#solucoes"
              className="text-sm sm:text-base font-medium text-[#111] bg-white/70 px-7 py-4 rounded-full hover:bg-white transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-black/10 font-sans border border-black/5"
            >
              Conhecer as Soluções
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
