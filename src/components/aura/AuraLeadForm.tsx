'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ScrollWordReveal } from '@/components/ui/ScrollWordReveal';

export function AuraLeadForm() {
  const [name, setName] = useState('');
  const [profile, setProfile] = useState('Empresarial (PME / MEI)');
  const [intent, setIntent] = useState('Reduzir custos do plano atual');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || 'Olá';
    const message = `Olá, LJR Assessoria! Meu nome é ${cleanName}. Gostaria de ${intent.toLowerCase()} para modalidade ${profile}.`;
    const whatsappUrl = `https://wa.me/5535999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={sectionRef} id="contato" className="max-w-[1240px] mx-auto px-6 py-20">
      <div
        className={`rounded-[36px] p-8 sm:p-16 text-white relative overflow-hidden shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-[0.98]'
        }`}
        style={{
          background: 'radial-gradient(at 80% 80%, rgb(20, 60, 48) 0%, rgb(8, 24, 18) 60%, rgb(4, 10, 8) 100%)',
        }}
      >
        {/* Glow */}
        <div
          className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full pointer-events-none opacity-30 animate-pulse"
          style={{ background: 'radial-gradient(circle, #0daa82 0%, transparent 70%)' }}
        />

        {/* Ambient Brand Watermark */}
        <div className="absolute left-6 bottom-6 opacity-5 pointer-events-none w-64 h-64">
          <Image src="/images/brand/monograma-white.png" alt="" fill className="object-contain" />
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="flex justify-center mb-4">
            <div className="relative w-14 h-14 hover:scale-110 transition-transform">
              <Image src="/images/brand/monograma-white.png" alt="LJR" fill className="object-contain" />
            </div>
          </div>

          <span
            className={`font-caveat text-2xl text-emerald-400 block mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            ( comece agora )
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-urbanist font-extrabold tracking-tight mb-6">
            <ScrollWordReveal
              text="Pronto para encontrar o melhor plano de saúde com apoio técnico?"
              active={isVisible}
              startDelay={150}
              speed={35}
            />
          </h2>
          <p className="text-white/70 font-sans text-base sm:text-lg mb-10 max-w-xl mx-auto">
            <ScrollWordReveal
              text="Sem custo de consultoria e sem robôs. Preencha seus dados abaixo para iniciar uma conversa direta via WhatsApp com nossos especialistas em Alfenas."
              active={isVisible}
              startDelay={450}
              speed={16}
            />
          </p>

          <form
            onSubmit={handleSubmit}
            className={`bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 text-left max-w-xl mx-auto space-y-4 shadow-xl transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div>
              <label htmlFor="leadName" className="block text-xs font-mono font-semibold text-white/80 uppercase mb-2">
                Seu Nome
              </label>
              <input
                id="leadName"
                type="text"
                placeholder="Ex: Carlos Silva"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-emerald-400 font-sans text-sm transition-colors"
              />
            </div>

            <div>
              <label htmlFor="leadProfile" className="block text-xs font-mono font-semibold text-white/80 uppercase mb-2">
                Perfil de Atendimento
              </label>
              <select
                id="leadProfile"
                value={profile}
                onChange={(e) => setProfile(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#081813] border border-white/20 text-white focus:outline-none focus:border-emerald-400 font-sans text-sm transition-colors"
              >
                <option value="Empresarial (PME / MEI)">Empresarial (PME ou MEI)</option>
                <option value="Familiar">Familiar (Pais, Filhos e Cônjuge)</option>
                <option value="Individual / Autônomo">Individual ou Profissional Autônomo</option>
              </select>
            </div>

            <div>
              <label htmlFor="leadIntent" className="block text-xs font-mono font-semibold text-white/80 uppercase mb-2">
                Qual é o seu objetivo principal?
              </label>
              <select
                id="leadIntent"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#081813] border border-white/20 text-white focus:outline-none focus:border-emerald-400 font-sans text-sm transition-colors"
              >
                <option value="Reduzir custos do plano atual">Reduzir custos do plano atual</option>
                <option value="Trocar de plano sem cumprir carência">Trocar de plano sem cumprir carência (Portabilidade)</option>
                <option value="Contratar um novo plano pela primeira vez">Contratar um novo plano pela primeira vez</option>
                <option value="Auditar faturas e reajustes abusivos">Auditar faturas e reajustes da minha empresa</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-[#ff5a3d] hover:bg-[#e04a2f] text-white font-sans font-bold py-4 rounded-xl shadow-xl shadow-[#ff5a3d]/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-base group"
            >
              <span>Iniciar Atendimento via WhatsApp</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <p className="text-center text-xs text-white/40 pt-2 font-sans">
              ✦ Atendimento rápido de segunda a sexta • Sem compromisso
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
