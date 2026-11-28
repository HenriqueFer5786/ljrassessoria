import React from 'react';

export function AuraProofStats() {
  const stats = [
    { number: '+10', label: 'Anos de Atuação', sub: 'Experiência sólida no Sul de Minas' },
    { number: 'R$ 0', label: 'Custo de Consultoria', sub: '100% gratuita para clientes' },
    { number: '+2.500', label: 'Vidas Assessoradas', sub: 'Pessoas e empresas protegidas' },
    { number: '98%', label: 'Índice de Retenção', sub: 'Satisfação contínua no pós-venda' },
  ];

  return (
    <section className="max-w-[1240px] mx-auto px-6 py-12">
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-4xl sm:text-5xl lg:text-6xl font-urbanist font-extrabold text-[#111111] tracking-tight mb-2">
              {s.number}
            </div>
            <div className="text-base sm:text-lg font-urbanist font-bold text-[#ff5a3d] mb-1">
              {s.label}
            </div>
            <div className="text-xs sm:text-sm text-[#777] font-sans">
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Quote Testimonial Card */}
      <div
        className="rounded-[28px] p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden"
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
