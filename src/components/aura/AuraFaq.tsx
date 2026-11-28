'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ScrollWordReveal } from '@/components/ui/ScrollWordReveal';

export function AuraFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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

  const faqs = [
    {
      q: 'A consultoria da LJR Assessoria tem algum custo para mim ou para minha empresa?',
      a: 'Não. Nosso trabalho de assessoria, estudo comparativo, levantamento de rede e suporte contínuo é 100% gratuito para o cliente. Somos remunerados diretamente pelas operadoras parceiras, sem qualquer acréscimo no valor da mensalidade.',
    },
    {
      q: 'Posso trocar de plano sem cumprir novas carências?',
      a: 'Sim! Através das regras de portabilidade de carências regulamentadas pela ANS, é possível migrar de operadora ou plano mantendo todos os prazos já cumpridos no plano anterior, desde que respeitados os requisitos de permanência.',
    },
    {
      q: 'A partir de quantas vidas uma empresa pode contratar?',
      a: 'A contratação de planos de saúde empresariais (PME) pode ser feita a partir de apenas 2 vidas (titulares ou dependentes), utilizando CNPJ ativo ou até mesmo MEI (Microempreendedor Individual).',
    },
    {
      q: 'Qual é o diferencial do pós-venda da LJR Assessoria?',
      a: 'Ao contrário de corretores comuns que somem após o fechamento, nós continuamos prestando suporte ativo durante toda a vigência do contrato: acompanhamos autorizações médicas, auxiliamos o RH na movimentação cadastral e realizamos auditoria técnica nos reajustes anuais.',
    },
    {
      q: 'Quais operadoras a LJR comercializa em Alfenas e região?',
      a: 'Trabalhamos com as principais operadoras com rede hospitalar e ambulatorial em Alfenas e no Sul de Minas, incluindo Unimed, Amil, Bradesco Saúde, SulAmérica, NotreDame Intermédica, entre outras.',
    },
  ];

  return (
    <section ref={sectionRef} id="faq" className="max-w-[1240px] mx-auto px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span
            className={`font-caveat text-2xl text-[#ff5a3d] block mb-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            ( tire suas dúvidas )
          </span>
          <h2 className="text-3xl sm:text-5xl font-urbanist font-extrabold text-[#111111] tracking-tight">
            <ScrollWordReveal
              text="Perguntas Frequentes"
              active={isVisible}
              startDelay={150}
              speed={40}
            />
          </h2>
          <p className="mt-4 text-[#666] font-sans text-base">
            <ScrollWordReveal
              text="Tudo o que você precisa saber sobre como funciona a assessoria."
              active={isVisible}
              startDelay={300}
              speed={25}
            />
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-white/80 backdrop-blur-md rounded-2xl border border-black/5 overflow-hidden transition-all duration-500 shadow-sm hover:shadow-md ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{
                  transitionDelay: isVisible ? `${250 + idx * 80}ms` : '0ms',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 font-urbanist font-bold text-lg sm:text-xl text-[#111111] hover:text-[#ff5a3d] transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`text-2xl text-[#888] shrink-0 font-mono transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#ff5a3d]' : ''}`}>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-[#666] font-sans text-base leading-relaxed border-t border-black/5 pt-4 animate-[fadeIn_0.3s_ease-out]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
