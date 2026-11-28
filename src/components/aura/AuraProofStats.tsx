'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export function AuraProofStats() {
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

  const stats = [
    {
      number: '+10',
      label: 'Anos de Atuação',
      sub: 'Experiência sólida no Sul de Minas',
      badge: 'Tradição & Solidez',
      accent: 'from-[#0daa82] to-[#004b38]',
    },
    {
      number: 'R$ 0',
      label: 'Custo de Consultoria',
      sub: '100% gratuita para clientes',
      badge: 'Zero Taxas Ocultas',
      accent: 'from-[#ff5a3d] to-[#c22f16]',
    },
    {
      number: '+2.500',
      label: 'Vidas Assessoradas',
      sub: 'Pessoas e empresas protegidas',
      badge: 'PME & Famílias',
      accent: 'from-[#0daa82] to-[#34d399]',
    },
    {
      number: '98%',
      label: 'Índice de Retenção',
      sub: 'Satisfação contínua no pós-venda',
      badge: 'Pós-Venda Ativo',
      accent: 'from-[#ff5a3d] to-[#e04a2f]',
    },
  ];

  return (
    <section ref={sectionRef} className="max-w-[1240px] mx-auto px-6 py-12">
      {/* 4 Modern Stat Cards with Staggered Entrance */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-12">
        {stats.map((s, idx) => {
          const delays = ['delay-0', 'delay-150', 'delay-300', 'delay-450'];
          return (
            <div
              key={idx}
              className={`group relative rounded-[28px] p-7 sm:p-8 bg-white/80 backdrop-blur-xl border border-black/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_45px_-10px_rgba(0,75,56,0.15)] hover:bg-white hover:-translate-y-2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                delays[idx]
              } ${
                isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
              }`}
            >
              {/* Top Accent Gradient Line */}
              <div
                className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${s.accent} mb-6 transition-all duration-500 group-hover:w-20`}
              />

              {/* Card Header: Mini Monogram / Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono font-bold tracking-wider text-[#777] uppercase px-2.5 py-1 rounded-full bg-black/[0.03] border border-black/5">
                  {s.badge}
                </span>
                <div className="relative w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity">
                  <Image src="/images/brand/monograma-color.png" alt="" fill className="object-contain" />
                </div>
              </div>

              {/* Giant Metric Number */}
              <div className="text-4xl sm:text-5xl lg:text-6xl font-urbanist font-extrabold text-[#111111] tracking-tight mb-2 group-hover:scale-[1.02] transition-transform">
                {s.number}
              </div>

              {/* Metric Label */}
              <div className="text-base sm:text-lg font-urbanist font-bold text-[#ff5a3d] mb-1">
                {s.label}
              </div>

              {/* Subtitle */}
              <div className="text-xs sm:text-sm text-[#777] font-sans leading-relaxed">
                {s.sub}
              </div>

              {/* Hover Ambient Ring Glow */}
              <div className="absolute inset-0 rounded-[28px] border-2 border-transparent group-hover:border-emerald-500/20 pointer-events-none transition-colors duration-500" />
            </div>
          );
        })}
      </div>

      {/* Quote Testimonial Card with Progressive Entrance */}
      <div
        className={`rounded-[32px] p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden transition-all duration-700 delay-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
        }`}
        style={{
          background: 'radial-gradient(circle at 80% 20%, rgb(20, 60, 48) 0%, rgb(8, 24, 18) 70%, rgb(4, 12, 9) 100%)',
        }}
      >
        <div className="max-w-3xl relative z-10">
          <span className="font-caveat text-xl sm:text-2xl text-emerald-400 block mb-3">
            ( caso real em Alfenas )
          </span>
          <blockquote className="text-xl sm:text-2xl lg:text-3xl font-urbanist font-medium leading-snug mb-6">
            &ldquo;A LJR fez um diagnóstico completo dos benefícios da nossa empresa. Conseguimos reduzir custos sem perder os hospitais que nossos colaboradores utilizam.&rdquo;
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center font-bold font-urbanist text-emerald-300">
              EA
            </div>
            <div>
              <p className="font-urbanist font-bold text-base sm:text-lg text-white">Empresa Cliente em Alfenas/MG</p>
              <p className="text-xs sm:text-sm text-white/60 font-sans">Plano Empresarial PME • 45 vidas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
