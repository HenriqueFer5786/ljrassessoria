import React from 'react';
import Image from 'next/image';

export function AuraTrustStrip() {
  const items = [
    'ALFENAS E REGIÃO',
    'SUL DE MINAS GERAIS',
    'AUDITORIA TÉCNICA',
    'PORTABILIDADE SEM CARÊNCIA',
    'ATENDIMENTO HUMANIZADO',
    'REDUÇÃO DE SINISTRALIDADE',
    'SUPORTE DIRETO AO RH',
  ];

  return (
    <section className="max-w-[1240px] mx-auto px-6 py-14">
      <div className="flex items-center justify-center flex-wrap gap-x-8 gap-y-4 text-xs sm:text-sm font-semibold tracking-widest text-[#888] font-mono uppercase">
        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            <span className="hover:text-[#111] transition-colors">{item}</span>
            {idx < items.length - 1 && (
              <span className="inline-flex items-center">
                <span className="relative w-3.5 h-3.5 inline-block opacity-70">
                  <Image src="/images/brand/monograma-color.png" alt="" fill className="object-contain" />
                </span>
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
