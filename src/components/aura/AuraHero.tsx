'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';

export function AuraHero() {
  useEffect(() => {
    // Trigger staggered entrance for words
    const words = document.querySelectorAll('.aura-word');
    words.forEach((w, i) => {
      setTimeout(() => {
        w.classList.add('in');
      }, 70 * i);
    });
  }, []);

  return (
    <>
      {/* Status Badge */}
      <div className="relative z-30 flex justify-center -mb-4 mt-24 sm:mt-28 px-4">
        <div className="bg-[#0a0a0a] text-white text-xs font-medium pl-2.5 pr-4 py-1.5 rounded-full flex items-center gap-2.5 shadow-xl shadow-black/20 font-sans border border-white/10">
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
      <section className="relative max-w-[1240px] mx-auto px-6 pt-12 pb-12 text-center">
        {/* Social Trust Bar with Brand Monogram */}
        <div className="flex items-center justify-center gap-3 mb-8">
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

        {/* Giant Dynamic Headline */}
        <h1 className="font-semibold tracking-tight mx-auto max-w-5xl leading-[0.98]">
          <span className="block text-[2.75rem] sm:text-7xl lg:text-[5.5rem] font-urbanist font-semibold tracking-tight">
            <span className="aura-word in">Seu</span>{' '}
            <span
              className="inline-flex align-middle items-center justify-center px-4 h-9 sm:h-12 lg:h-14 rounded-full mx-1.5 overflow-hidden relative -translate-y-1 shadow-lg shadow-[#ff5a3d]/25"
              style={{ background: 'linear-gradient(135deg, #ff5a3d, #c22f16)' }}
            >
              <span className="text-white text-xs sm:text-sm font-semibold tracking-wider font-mono">
                LJR.ASSESSORIA
              </span>
            </span>{' '}
            <span className="text-[#ff5a3d] font-urbanist font-semibold tracking-tight">
              <span className="aura-word in">Plano</span> <span className="aura-word in">de</span> <span className="aura-word in">Saúde</span>
            </span>
          </span>
          <span className="block text-[2.75rem] sm:text-7xl lg:text-[5.5rem] mt-1 font-urbanist font-semibold tracking-tight">
            <span className="text-[#9a9a9a] font-urbanist font-semibold tracking-tight">
              <span className="aura-word in">com</span>
            </span>{' '}
            <span className="aura-word in">Escolha</span> <span className="aura-word in">Consciente</span>
          </span>
          <span className="block text-[2.75rem] sm:text-7xl lg:text-[5.5rem] mt-1 font-urbanist font-semibold tracking-tight">
            <span className="text-[#9a9a9a] font-urbanist font-semibold tracking-tight">
              <span className="aura-word in">e</span>
            </span>{' '}
            <span className="aura-word in">Pós-Venda</span> <span className="aura-word in">Ativo</span>
          </span>
        </h1>

        <p className="mt-8 text-base sm:text-lg text-[#6f6f6f] max-w-xl mx-auto leading-relaxed font-sans">
          Orientação especializada para empresas, pessoas e famílias. Da análise técnica de carências e redes ao acompanhamento contínuo após a contratação.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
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
      </section>
    </>
  );
}
