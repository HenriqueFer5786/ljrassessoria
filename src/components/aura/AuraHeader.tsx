'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export function AuraHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollingUp, setScrollingUp] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if scrolled beyond fold
      if (currentScrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detect scroll direction (scrolling up vs scrolling down)
      if (currentScrollY < lastScrollY && currentScrollY > 100) {
        setScrollingUp(true);
      } else {
        setScrollingUp(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Collapsed state: user is scrolled down, NOT hovering, and NOT scrolling up
  const isCollapsed = scrolled && !hovered && !scrollingUp;

  return (
    <div className="fixed top-3 sm:top-4 inset-x-0 z-50 flex justify-center pointer-events-none px-4">
      <header
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center ${
          isCollapsed
            ? 'w-14 h-14 rounded-full p-2 bg-white/85 backdrop-blur-xl border border-black/10 shadow-2xl shadow-black/15 cursor-pointer justify-center hover:scale-110 active:scale-95'
            : 'w-full max-w-[1080px] h-14 sm:h-16 rounded-full px-3 sm:px-7 py-2 bg-white/80 backdrop-blur-xl border border-black/10 shadow-xl shadow-black/5 justify-between'
        }`}
        style={{
          boxShadow: isCollapsed
            ? '0 12px 30px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.6) inset'
            : '0 12px 35px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.7) inset',
        }}
        onClick={() => {
          if (isCollapsed) setHovered(true);
        }}
      >
        {isCollapsed ? (
          /* Collapsed Icon-Only View (Liquid Glass Orb with Monogram) */
          <div className="relative w-9 h-9 flex items-center justify-center animate-fadeIn">
            <Image
              src="/images/brand/monograma-color.png"
              alt="LJR Monograma"
              fill
              className="object-contain"
              priority
            />
            {/* Pulsing indicator */}
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white animate-pulse" />
          </div>
        ) : (
          /* Expanded Full Liquid Glass Navbar */
          <>
            {/* Logo: Official Horizontal Brandmark */}
            <a href="#top" className="flex items-center gap-2 group shrink-0">
              <div className="relative h-9 w-28 sm:w-36 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/brand/logo-horizontal.png"
                  alt="LJR Assessoria"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#444] font-sans">
              <a href="#solucoes" className="hover:text-[#004b38] transition-colors">Soluções</a>
              <a href="#diferenciais" className="hover:text-[#004b38] transition-colors">Diferenciais</a>
              <a href="#processo" className="hover:text-[#004b38] transition-colors">Como Funciona</a>
              <a href="#modalidades" className="hover:text-[#004b38] transition-colors">Modalidades</a>
              <a href="#faq" className="hover:text-[#004b38] transition-colors">Dúvidas</a>
            </nav>

            {/* Right Action Button */}
            <a
              href="#contato" data-contact-message=""
              className="bg-[#111111] hover:bg-black text-white text-xs sm:text-sm font-medium px-3 sm:px-5 py-2.5 rounded-full shadow-md shadow-black/20 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shrink-0 font-sans"
            >
              <span>Fale com a LJR</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </>
        )}
      </header>
    </div>
  );
}
