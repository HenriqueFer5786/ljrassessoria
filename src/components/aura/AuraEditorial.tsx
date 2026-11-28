import React from 'react';

export function AuraEditorial() {
  return (
    <section id="diferenciais" className="max-w-[1240px] mx-auto px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <span className="font-caveat text-2xl sm:text-3xl text-[#ff5a3d] block mb-4">
          ( do problema à solução )
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-urbanist font-bold text-[#111111] tracking-tight leading-[1.08] mb-8">
          Contratar um plano de saúde sem assessoria especializada é assumir o risco de reajustes abusivos e surpresas em carências.
        </h2>

        <div className="grid sm:grid-cols-2 gap-8 text-[#555] font-sans text-base sm:text-lg leading-relaxed pt-4 border-t border-black/10">
          <p>
            Na LJR Assessoria, não atuamos como meros corretores de venda rápida. Fazemos uma auditoria completa das suas necessidades de rede hospitalar, carências contratuais e perfil de utilização.
          </p>
          <p>
            O nosso compromisso permanece após a assinatura: acompanhamos seu plano de saúde o ano todo, auxiliando em liberações médicas, inclusões de beneficiários e renegociação de reajustes.
          </p>
        </div>
      </div>
    </section>
  );
}
