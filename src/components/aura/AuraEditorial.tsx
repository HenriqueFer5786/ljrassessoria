'use client';

import React, { useEffect, useRef, useState } from 'react';

function ScrollWordReveal({
  text,
  active,
  startDelay = 0,
  speed = 35,
  className = '',
}: {
  text: string;
  active: boolean;
  startDelay?: number;
  speed?: number;
  className?: string;
}) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className={`inline-block mr-[0.25em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            active ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-2.5 blur-[4px]'
          }`}
          style={{
            transitionDelay: active ? `${startDelay + i * speed}ms` : '0ms',
            willChange: 'transform, opacity, filter',
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export function AuraEditorial() {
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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="diferenciais"
      className="max-w-[1240px] mx-auto px-6 py-20 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        {/* Editorial cursive label */}
        <div
          className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'
          }`}
        >
          <span className="font-caveat text-2xl sm:text-3xl text-[#ff5a3d] inline-flex items-center gap-2 mb-4">
            <span>( do problema à solução )</span>
            <span className="w-8 h-[1px] bg-[#ff5a3d]/40"></span>
          </span>
        </div>

        {/* Main Headline with Word-by-Word Typing Entrance on Scroll */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-urbanist font-bold text-[#111111] tracking-tight leading-[1.08] mb-10">
          <ScrollWordReveal
            text="Contratar um plano de saúde sem assessoria especializada é assumir o risco de reajustes abusivos e surpresas em carências."
            active={isVisible}
            startDelay={150}
            speed={40}
          />
        </h2>

        {/* Modern 2-Column Cards with Progressive Word Reveal */}
        <div className="grid sm:grid-cols-2 gap-6 pt-4">
          {/* Card 1 */}
          <div
            className={`bg-white/70 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-black/5 shadow-sm hover:shadow-xl hover:bg-white hover:-translate-y-1 transition-all duration-700 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-sm'
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#0daa82]"></span>
              <span className="text-xs font-mono font-bold tracking-wider text-[#004b38] uppercase">
                Auditoria Isenta
              </span>
            </div>
            <p className="text-[#555] font-sans text-base sm:text-[17px] leading-relaxed">
              <ScrollWordReveal
                text="Na LJR Assessoria, não atuamos como meros corretores de venda rápida. Fazemos uma auditoria completa das suas necessidades de rede hospitalar, carências contratuais e perfil de utilização."
                active={isVisible}
                startDelay={600}
                speed={18}
              />
            </p>
          </div>

          {/* Card 2 */}
          <div
            className={`bg-white/70 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-black/5 shadow-sm hover:shadow-xl hover:bg-white hover:-translate-y-1 transition-all duration-700 delay-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-sm'
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#ff5a3d]"></span>
              <span className="text-xs font-mono font-bold tracking-wider text-[#ff5a3d] uppercase">
                Acompanhamento Contínuo
              </span>
            </div>
            <p className="text-[#555] font-sans text-base sm:text-[17px] leading-relaxed">
              <ScrollWordReveal
                text="O nosso compromisso permanece após a assinatura: acompanhamos seu plano de saúde o ano todo, auxiliando em liberações médicas, inclusões de beneficiários e renegociação de reajustes."
                active={isVisible}
                startDelay={850}
                speed={18}
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
