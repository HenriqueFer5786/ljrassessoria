import React from 'react';

export function AuraMarquees() {
  const wordsA = [
    'GESTÃO DE BENEFÍCIOS',
    'AUDITORIA DE FATURAS',
    'REDUÇÃO DE CARÊNCIAS',
    'SUPORTE AO COLABORADOR',
    'PORTABILIDADE ATIVA',
    'CONSULTORIA GRATUITA',
    'ATENDIMENTO EM ALFENAS',
  ];

  const wordsB = [
    'SAÚDE EMPRESARIAL',
    'PLANOS INDIVIDUAIS',
    'PROTEÇÃO FAMILIAR',
    'PÓS-VENDA HUMANO',
    'ECONOMIA REAL',
    'COBERTURA NACIONAL',
    'LJR ASSESSORIA',
  ];

  return (
    <section className="relative py-12 overflow-hidden my-6">
      {/* Top Banner - Dark Emerald tilted at -4deg */}
      <div
        className="w-[120%] -ml-[10%] bg-[#081813] text-white py-4 shadow-xl transform -rotate-2 sm:-rotate-3 relative z-10 border-y border-emerald-500/30"
      >
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 font-urbanist font-bold text-lg sm:text-2xl tracking-tight text-white/90">
          {[...wordsA, ...wordsA, ...wordsA].map((word, i) => (
            <div key={i} className="flex items-center gap-8">
              <span>{word}</span>
              <span className="text-emerald-400 text-sm font-normal">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Banner - Terracotta tilted at +3deg */}
      <div
        className="w-[120%] -ml-[10%] bg-[#ff5a3d] text-white py-3.5 shadow-2xl transform rotate-1 sm:rotate-2 relative z-20 -mt-3"
      >
        <div className="animate-marquee-reverse whitespace-nowrap flex items-center gap-8 font-urbanist font-extrabold text-base sm:text-xl tracking-tight text-white">
          {[...wordsB, ...wordsB, ...wordsB].map((word, i) => (
            <div key={i} className="flex items-center gap-8">
              <span>{word}</span>
              <span className="text-white/60 text-xs font-normal">●</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
