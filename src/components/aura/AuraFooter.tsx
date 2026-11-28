import React from 'react';
import Image from 'next/image';

export function AuraFooter() {
  return (
    <footer className="relative bg-[#050c09] text-white overflow-hidden py-16 border-t border-white/10">
      {/* Ambient emerald radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-48 pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle at 50% 0%, #0daa82 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 flex flex-col items-center justify-center text-center">
        {/* Centered Brand Logo (Clean, no container box, high resolution) */}
        <a href="#top" className="group inline-block transition-transform duration-300 hover:scale-105 mb-8">
          <div className="relative h-12 w-52 sm:h-14 sm:w-64">
            <Image
              src="/images/brand/logo-horizontal.png"
              alt="LJR Assessoria"
              fill
              className="object-contain brightness-0 invert"
              priority
            />
          </div>
        </a>

        {/* Minimal, elegant copyright */}
        <div className="text-xs text-white/40 font-sans space-y-1.5">
          <p>© {new Date().getFullYear()} LJR Assessoria em Saúde. Todos os direitos reservados.</p>
          <p className="text-[11px] text-white/30">Alfenas e Região • Sul de Minas Gerais</p>
        </div>
      </div>
    </footer>
  );
}
