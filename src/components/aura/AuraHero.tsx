'use client';

import React from 'react';
import Image from 'next/image';
import { TypeReveal } from '@/components/ui/TypeReveal';
import { AuraLogoAssembly } from '@/components/aura/AuraLogoAssembly';
import styles from './AuraHero.module.css';

export function AuraHero() {
  return (
    <>
      {/* Top Status Badge */}
      <div className={`relative z-30 flex justify-center -mb-2 sm:-mb-4 mt-24 sm:mt-28 px-4 ${styles.status}`}>
        <div className={`bg-[#0a0a0a] text-white text-[10px] sm:text-xs font-medium min-w-0 pl-2.5 pr-4 py-1.5 rounded-full flex items-center gap-2.5 shadow-xl shadow-black/20 font-sans border border-white/10 animate-fade-in ${styles.statusPill}`}>
          <div className="relative w-5 h-5 shrink-0">
            <Image
              src="/images/brand/monograma-color.png"
              alt="LJR"
              fill
              className="object-contain"
            />
          </div>
          <span className="w-2 h-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)] animate-pulse"></span>
          <span>Assessoria Especializada em Saúde Suplementar • Alfenas e Região</span>
        </div>
      </div>

      {/* Hero Content Section */}
      <section id="ljr-hero" className={`relative w-full max-w-[1320px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8 sm:pb-12 flex flex-col items-center justify-center text-center ${styles.hero}`}>
        {/* Social Trust Bar with Brand Monogram */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-5 sm:mb-6 animate-fade-in ${styles.trust}`}>
          <div className={`flex -space-x-1.5 items-center ${styles.trustIcons}`}>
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
          <p className={`text-sm sm:text-base text-[#6f6f6f] font-sans font-medium ${styles.trustText}`}>
            Mais de <strong className="text-[#111111] font-semibold">10 anos de experiência</strong> cuidando de você e da sua empresa.
          </p>
        </div>

        {/* Centralized Animated Monogram Assembly (Slide 05 - Brand Experience) */}
        <div className={`flex w-full justify-center items-center mb-6 sm:mb-7 ${styles.logoStage}`}>
          <AuraLogoAssembly size={150} showOrbits={true} />
        </div>

        {/* Dynamic Headline with Letter-by-Letter Typing Animation (Balanced Size) */}
        <div className="max-w-4xl sm:max-w-5xl mx-auto w-full">
          <h1 className={`font-semibold tracking-tight leading-[1.04] ${styles.headline}`}>
            <span className="block text-3xl sm:text-5xl md:text-6xl lg:text-[3.85rem] xl:text-[4.35rem] font-urbanist font-semibold tracking-tight">
              <TypeReveal text="Seu" delay={120} interval={35} />{' '}
              <span
                className={`inline-flex align-middle items-center justify-center px-3.5 sm:px-4.5 h-8 sm:h-11 lg:h-12 rounded-full mx-1 sm:mx-1.5 overflow-hidden relative -translate-y-0.5 shadow-lg shadow-[#ff5a3d]/25 animate-pop-in ${styles.brandPill}`}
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

            <span className="block text-3xl sm:text-5xl md:text-6xl lg:text-[3.85rem] xl:text-[4.35rem] mt-1.5 font-urbanist font-semibold tracking-tight">
              <span className="text-[#9a9a9a] font-urbanist font-semibold tracking-tight">
                <TypeReveal text="com" delay={1150} interval={30} />
              </span>{' '}
              <TypeReveal text="Escolha Consciente" delay={1280} interval={28} />
            </span>

            <span className="block text-3xl sm:text-5xl md:text-6xl lg:text-[3.85rem] xl:text-[4.35rem] mt-1.5 font-urbanist font-semibold tracking-tight">
              <span className="text-[#9a9a9a] font-urbanist font-semibold tracking-tight">
                <TypeReveal text="e" delay={1850} interval={30} />
              </span>{' '}
              <TypeReveal text="Pós-Venda Ativo" delay={1950} interval={28} />
            </span>
          </h1>

          <p className={`mt-6 sm:mt-8 text-base sm:text-lg text-[#6f6f6f] max-w-xl mx-auto leading-relaxed font-sans ${styles.description}`}>
            <span className={styles.desktopDescription}><TypeReveal
              text="Orientação especializada para empresas, pessoas e famílias. Da análise técnica de carências e redes ao acompanhamento contínuo após a contratação."
              delay={2450}
              interval={8}
            /></span>
            <span className={styles.mobileDescription}>Orientação para empresas, pessoas e famílias. Da análise de carências e redes ao pós-venda contínuo.</span>
          </p>

          <div className={`mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 animate-fade-in-delayed ${styles.actions}`}>
            <a
              href="#contato" data-contact-message=""
              className="group justify-center bg-[#111111] text-white text-sm font-medium px-7 py-3.5 rounded-full shadow-xl shadow-black/25 flex items-center gap-2 hover:bg-black transition-all duration-300 hover:scale-105 active:scale-95 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#ff5a3d]/40 font-sans"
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
