import React from 'react';
import Image from 'next/image';

export function AuraInsideStamp() {
  return (
    <section className="max-w-[1240px] mx-auto px-6 py-12">
      <div
        className="rounded-[32px] p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl"
        style={{
          background: 'radial-gradient(at 10% 10%, rgb(18, 54, 42) 0%, rgb(10, 20, 16) 60%, rgb(4, 8, 6) 100%)',
        }}
      >
        {/* Background subtle watermark */}
        <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none w-96 h-96">
          <Image src="/images/brand/monograma-white.png" alt="" fill className="object-contain" />
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 relative z-10">
          <div className="max-w-2xl">
            <span className="font-caveat text-2xl text-emerald-400 block mb-3">
              ( compromisso ético )
            </span>
            <h2 className="text-3xl sm:text-5xl font-urbanist font-extrabold tracking-tight mb-6">
              Assessoria Independente focada no que é melhor para você.
            </h2>
            <p className="text-white/70 font-sans text-base sm:text-lg leading-relaxed mb-6">
              Não temos metas de vendas com operadoras específicas. Nossa missão é encontrar o equilíbrio ideal entre rede credenciada de qualidade e previsibilidade financeira para a sua realidade.
            </p>

            <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-mono">
              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white/90">
                ✦ AUDITORIA ISENTA
              </span>
              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white/90">
                ✦ SUPORTE LOCAL EM ALFENAS
              </span>
              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white/90">
                ✦ ZERO CUSTO PARA O CLIENTE
              </span>
            </div>
          </div>

          {/* Rotating Stamp with Official White Monogram inside */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 shrink-0 flex items-center justify-center">
            <svg
              className="w-full h-full animate-stamp text-emerald-400"
              viewBox="0 0 200 200"
              fill="currentColor"
            >
              <defs>
                <path
                  id="textcircle"
                  d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                />
              </defs>
              <text fontSize="9.5" fontWeight="bold" letterSpacing="1.8" fill="currentColor">
                <textPath href="#textcircle" startOffset="0%">
                  ★ LJR ASSESSORIA EM SAÚDE ★ CONSULTORIA INDEPENDENTE ★
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                <Image
                  src="/images/brand/monograma-white.png"
                  alt="LJR Monograma"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
