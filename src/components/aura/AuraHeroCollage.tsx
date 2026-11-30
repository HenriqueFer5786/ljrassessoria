import React from 'react';
import Image from 'next/image';

export function AuraHeroCollage() {
  return (
    <section className="w-full max-w-[1240px] mx-auto px-4 sm:px-6">
      <div className="relative w-full rounded-[20px] sm:rounded-[32px] overflow-hidden shadow-2xl shadow-black/35 border border-black/5 bg-[#0e271f] transition-transform duration-500 sm:hover:scale-[1.01]">
        <div className="relative w-full aspect-[1024/571]">
          <Image
            src="/images/hero-banner.jpg"
            alt="LJR Assessoria — Planos de Saúde com Estratégia. Não apenas preço."
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1240px) 100vw, 1240px"
          />
        </div>
      </div>
    </section>
  );
}
