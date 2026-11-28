import React from 'react';

export function AuraWorkflow() {
  const steps = [
    {
      num: '01',
      title: 'Diagnóstico & Raio-X',
      desc: 'Análise minuciosa da sua fatura atual, carências acumuladas e histórico de utilização para identificar gargalos e cobranças indevidas.',
    },
    {
      num: '02',
      title: 'Comparativo de Mercado',
      desc: 'Cruzamento técnico de tabelas, redes de hospitais, laboratórios e condições comerciais entre as principais operadoras ativas na região.',
    },
    {
      num: '03',
      title: 'Transição com Carência Zero',
      desc: 'Orientações precisas para migração ou contratação com aproveitamento integral de carências previamente cumpridas.',
    },
    {
      num: '04',
      title: 'Acompanhamento & Pós-Venda',
      desc: 'Nosso time permanece com você durante todo o ano para suporte em autorizações, inclusões e renegociação ativa de reajustes.',
    },
  ];

  return (
    <section id="processo" className="max-w-[1240px] mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="font-caveat text-2xl text-[#ff5a3d] block mb-2">
            ( método transparente )
          </span>
          <h2 className="text-3xl sm:text-5xl font-urbanist font-extrabold text-[#111111] tracking-tight">
            Como Funciona a Assessoria LJR
          </h2>
        </div>
        <p className="text-[#666] font-sans max-w-md text-base sm:text-lg">
          Do primeiro contato até o pós-venda contínuo, você conta com um parceiro técnico dedicado.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((st, idx) => (
          <div
            key={idx}
            className="group relative bg-white rounded-3xl p-8 border border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
          >
            {/* Top Step Number */}
            <div className="text-5xl font-urbanist font-extrabold text-[#0daa82]/20 group-hover:text-[#0daa82] transition-colors duration-500 mb-6">
              {st.num}
            </div>

            <h3 className="text-xl font-urbanist font-bold text-[#111111] mb-3 group-hover:text-[#ff5a3d] transition-colors duration-300">
              {st.title}
            </h3>

            <p className="text-sm text-[#666] font-sans leading-relaxed">
              {st.desc}
            </p>

            {/* Hover subtle glow border */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#0daa82]/40 rounded-3xl pointer-events-none transition-colors duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}
