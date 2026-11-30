import Image from 'next/image';

const items = [
  'ALFENAS E REGIÃO',
  'SUL DE MINAS GERAIS',
  'AUDITORIA TÉCNICA',
  'PORTABILIDADE SEM CARÊNCIA',
  'ATENDIMENTO HUMANIZADO',
  'REDUÇÃO DE SINISTRALIDADE',
  'SUPORTE DIRETO AO RH',
];

export function AuraTrustStrip() {
  return (
    <section className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-14" aria-label="Áreas de atuação e serviços">
      <ul className="grid grid-cols-2 gap-x-3 gap-y-3 sm:flex sm:items-center sm:justify-center sm:flex-wrap sm:gap-x-8 sm:gap-y-4 text-[10px] sm:text-sm font-semibold tracking-wider sm:tracking-widest text-[#626762] font-mono uppercase">
        {items.map((item, idx) => (
          <li key={item} className="flex min-w-0 items-center gap-2 sm:gap-8">
            <span className="relative w-3.5 h-3.5 shrink-0 opacity-70 sm:order-last sm:hidden">
              <Image src="/images/brand/monograma-color.png" alt="" fill className="object-contain" />
            </span>
            <span className="min-w-0 leading-snug hover:text-[#111] transition-colors">{item}</span>
            {idx < items.length - 1 && (
              <span className="relative hidden sm:block w-3.5 h-3.5 shrink-0 opacity-70">
                <Image src="/images/brand/monograma-color.png" alt="" fill className="object-contain" />
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
