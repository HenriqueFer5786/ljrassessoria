'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ScrollWordReveal } from '@/components/ui/ScrollWordReveal';

export function AuraAudienceProfiles() {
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
    <section ref={sectionRef} id="modalidades" className="max-w-[1240px] mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span
          className={`font-caveat text-2xl text-[#ff5a3d] block mb-2 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          ( escolha seu perfil )
        </span>
        <h2 className="text-3xl sm:text-5xl font-urbanist font-extrabold text-[#111111] tracking-tight">
          <ScrollWordReveal
            text="Para quem é a LJR Assessoria?"
            active={isVisible}
            startDelay={150}
            speed={40}
          />
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Profile 1: Empresas */}
        <div
          className={`bg-white/80 backdrop-blur-xl rounded-[32px] p-8 sm:p-12 border border-black/5 shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 flex flex-col justify-between group delay-150 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-bold">
                PESSOA JURÍDICA / MEI
              </span>
              <div className="relative w-8 h-8 opacity-80 group-hover:scale-110 transition-transform">
                <Image src="/images/brand/monograma-color.png" alt="LJR" fill className="object-contain" />
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-urbanist font-bold text-[#111111] mb-4">
              <ScrollWordReveal text="Para Empresas & Negócios" active={isVisible} startDelay={300} speed={40} />
            </h3>
            <p className="text-[#666] font-sans text-base leading-relaxed mb-6">
              <ScrollWordReveal
                text="Planos de saúde a partir de 2 vidas com preços até 40% menores em comparação a planos individuais. Gestão estratégica de sinistralidade e suporte ponta a ponta ao RH."
                active={isVisible}
                startDelay={450}
                speed={16}
              />
            </p>
            <ul className="space-y-3 font-sans text-sm text-[#444] mb-8">
              <li className="flex items-center gap-2 group/li">
                <span className="text-emerald-500 font-bold transition-transform group-hover/li:scale-125">✓</span>
                Redução de custos fixos sem perder a rede hospitalar
              </li>
              <li className="flex items-center gap-2 group/li">
                <span className="text-emerald-500 font-bold transition-transform group-hover/li:scale-125">✓</span>
                Suporte em admissões, demissões e reajustes
              </li>
              <li className="flex items-center gap-2 group/li">
                <span className="text-emerald-500 font-bold transition-transform group-hover/li:scale-125">✓</span>
                Atendimento humanizado para os seus colaboradores
              </li>
            </ul>
          </div>

          <a
            href="#contato" data-contact-message="Olá, LJR Assessoria! Gostaria de conversar sobre planos empresariais."
            className="w-full text-center bg-[#081813] hover:bg-black text-white font-sans font-semibold py-4 rounded-full transition-all duration-300 hover:scale-[1.02] shadow-xl"
          >
            Falar com Especialista em PME
          </a>
        </div>

        {/* Profile 2: Pessoa Física & Famílias */}
        <div
          className={`bg-white/80 backdrop-blur-xl rounded-[32px] p-8 sm:p-12 border border-black/5 shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 flex flex-col justify-between group delay-300 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#ff5a3d]/10 text-[#ff5a3d] text-xs font-mono font-bold">
                PESSOA FÍSICA & FAMÍLIA
              </span>
              <div className="relative w-8 h-8 opacity-80 group-hover:scale-110 transition-transform">
                <Image src="/images/brand/monograma-color.png" alt="LJR" fill className="object-contain" />
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-urbanist font-bold text-[#111111] mb-4">
              <ScrollWordReveal text="Para Você & Sua Família" active={isVisible} startDelay={400} speed={40} />
            </h3>
            <p className="text-[#666] font-sans text-base leading-relaxed mb-6">
              <ScrollWordReveal
                text="Tranquilidade para quem mais importa. Portabilidade segura de plano anterior, carência zero para procedimentos básicos e cobertura para exames e hospitais de confiança."
                active={isVisible}
                startDelay={550}
                speed={16}
              />
            </p>
            <ul className="space-y-3 font-sans text-sm text-[#444] mb-8">
              <li className="flex items-center gap-2 group/li">
                <span className="text-[#ff5a3d] font-bold transition-transform group-hover/li:scale-125">✓</span>
                Aproveitamento total de carências cumpridas
              </li>
              <li className="flex items-center gap-2 group/li">
                <span className="text-[#ff5a3d] font-bold transition-transform group-hover/li:scale-125">✓</span>
                Tabelas diferenciadas por entidade de classe e adesão
              </li>
              <li className="flex items-center gap-2 group/li">
                <span className="text-[#ff5a3d] font-bold transition-transform group-hover/li:scale-125">✓</span>
                Apoio ágil para agendamentos e autorizações
              </li>
            </ul>
          </div>

          <a
            href="#contato" data-contact-message="Olá, LJR Assessoria! Gostaria de conversar sobre planos individuais ou familiares."
            className="w-full text-center bg-[#ff5a3d] hover:bg-[#e04a2f] text-white font-sans font-semibold py-4 rounded-full transition-all duration-300 hover:scale-[1.02] shadow-xl shadow-[#ff5a3d]/25"
          >
            Falar com Especialista Individual
          </a>
        </div>
      </div>
    </section>
  );
}
