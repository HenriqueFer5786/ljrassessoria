'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Building2, UsersRound, UserRound, TrendingDown, RefreshCw, ShieldPlus, ScanSearch, Check, type LucideIcon } from 'lucide-react';
import { openContactModal } from '@/components/conversion/ContactModal';
import { ScrollWordReveal } from '@/components/ui/ScrollWordReveal';

type Option = {
  value: string;
  label: string;
  icon: LucideIcon;
  hint?: string;
};

function LuxurySelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Option[];
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const selectedOption = options.find((o) => o.value === value) || options[0];

  const SelectedIcon = selectedOption.icon;

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-xs font-mono font-semibold text-white/80 uppercase mb-2">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full px-4 py-3.5 rounded-xl bg-[#081813] border text-left text-white text-sm font-sans flex items-center justify-between transition-all duration-200 shadow-inner ${
          open ? 'border-emerald-400 ring-2 ring-emerald-400/20' : 'border-white/20 hover:border-white/40'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <SelectedIcon size={18} strokeWidth={1.7} className="text-emerald-300 shrink-0" aria-hidden="true" />
          <span className="min-w-0 font-medium text-white break-words">{selectedOption.label}</span>
        </div>
        <svg
          className={`w-4 h-4 text-white/60 transition-transform duration-300 shrink-0 ml-2 ${
            open ? 'rotate-180 text-emerald-400' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Floating Luxury Glass Dropdown Menu */}
      {open && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 bg-[#061510]/95 backdrop-blur-2xl border border-emerald-500/30 rounded-2xl shadow-2xl p-1.5 space-y-1 overflow-hidden animate-[fadeIn_0.2s_ease-out]">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            const Icon = opt.icon;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3.5 py-3 rounded-xl flex items-center justify-between text-left text-sm font-sans transition-all duration-150 ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30 shadow-sm'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Icon size={17} strokeWidth={1.7} className={`shrink-0 ${isSelected ? 'text-emerald-300' : 'text-white/55'}`} aria-hidden="true" />
                  <span>{opt.label}</span>
                </div>
                {isSelected && (
                  <span className="text-emerald-300 shrink-0 ml-2">
                    <Check size={14} strokeWidth={2} aria-label="Selecionado" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function AuraLeadForm() {
  const [name, setName] = useState('');
  const [profile, setProfile] = useState('Empresarial (PME ou MEI)');
  useEffect(() => {
    const allowed = ['Empresarial (PME ou MEI)', 'Familiar (Pais, Filhos e Cônjuge)', 'Individual ou Profissional Autônomo'];
    const selectProfile = (event: Event) => {
      const profile = (event as CustomEvent<unknown>).detail;
      if (typeof profile === 'string' && allowed.includes(profile)) setProfile(profile);
    };
    window.addEventListener('ljr:select-profile', selectProfile);
    return () => window.removeEventListener('ljr:select-profile', selectProfile);
  }, []);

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

  const profileOptions: Option[] = [
    { value: 'Empresarial (PME ou MEI)', label: 'Empresarial (PME ou MEI)', icon: Building2 },
    { value: 'Familiar (Pais, Filhos e Cônjuge)', label: 'Familiar (Pais, Filhos e Cônjuge)', icon: UsersRound },
    { value: 'Individual ou Profissional Autônomo', label: 'Individual ou Profissional Autônomo', icon: UserRound },
  ];

  const intentOptions: Option[] = [
    { value: 'Reduzir custos do plano atual', label: 'Reduzir custos do plano atual', icon: TrendingDown },
    { value: 'Trocar de plano sem cumprir carência (Portabilidade)', label: 'Trocar de plano sem cumprir carência (Portabilidade)', icon: RefreshCw },
    { value: 'Contratar um novo plano pela primeira vez', label: 'Contratar um novo plano pela primeira vez', icon: ShieldPlus },
    { value: 'Auditar faturas e reajustes abusivos', label: 'Auditar faturas e reajustes da minha empresa', icon: ScanSearch },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const introduction = cleanName ? ` Meu nome é ${cleanName}.` : '';
    const message = `Olá, LJR Assessoria!${introduction} Gostaria de ${intent.toLowerCase()} para modalidade ${profile}.`;
    openContactModal(message);
  };

  return (
    <section ref={sectionRef} id="contato" className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div
        className={`rounded-[36px] p-4 sm:p-16 text-white relative overflow-hidden shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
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
            className={`bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-4 sm:p-8 text-left max-w-xl mx-auto space-y-5 shadow-xl transition-all duration-700 delay-300 ${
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
                className="w-full px-4 py-3.5 rounded-xl bg-[#081813] border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 font-sans text-sm transition-all"
              />
            </div>

            {/* Custom Luxury Select 1: Perfil de Atendimento */}
            <LuxurySelect
              label="Perfil de Atendimento"
              value={profile}
              options={profileOptions}
              onChange={setProfile}
            />

            {/* Custom Luxury Select 2: Objetivo Principal */}
            <LuxurySelect
              label="Qual é o seu objetivo principal?"
              value={intent}
              options={intentOptions}
              onChange={setIntent}
            />

            <button
              type="submit"
              className="w-full mt-6 bg-[#ff5a3d] hover:bg-[#e04a2f] text-white font-sans font-semibold px-3 sm:px-5 py-3 sm:py-4 min-h-[48px] rounded-xl shadow-xl shadow-[#ff5a3d]/30 transition-all duration-300 sm:hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm sm:text-base leading-tight text-center group"
            >
              <span className="min-w-0">Falar pelo WhatsApp</span>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <p className="text-center text-xs text-white/40 pt-2 font-sans">
              Atendimento rápido de segunda a sexta • Sem compromisso
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
