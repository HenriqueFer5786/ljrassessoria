'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface AuraLogoAssemblyProps {
  className?: string;
  size?: number; // size in px (default 240)
  showOrbits?: boolean;
  showCaption?: boolean;
}

export function AuraLogoAssembly({
  className = '',
  size = 240,
  showOrbits = true,
  showCaption = true,
}: AuraLogoAssemblyProps) {
  const [isAssembled, setIsAssembled] = useState(false);
  const [key, setKey] = useState(0); // For triggering replay

  useEffect(() => {
    // Start assembly sequence on mount
    const timer = setTimeout(() => {
      setIsAssembled(true);
    }, 100);
    return () => clearTimeout(timer);
  }, [key]);

  const handleReplay = () => {
    setIsAssembled(false);
    setTimeout(() => {
      setKey((prev) => prev + 1);
    }, 50);
  };

  // The 4 pieces with their initial offsets from Slide 05:
  // piece 1: [-100px, -90px]
  // piece 2: [15px, 120px]
  // piece 3: [130px, -30px]
  // piece 4: [-140px, 55px]
  const pieces = [
    {
      src: '/images/brand/assembly/piece-1.png',
      offset: { x: -100, y: -90 },
      delay: 180,
    },
    {
      src: '/images/brand/assembly/piece-2.png',
      offset: { x: 15, y: 120 },
      delay: 370,
    },
    {
      src: '/images/brand/assembly/piece-3.png',
      offset: { x: 130, y: -30 },
      delay: 560,
    },
    {
      src: '/images/brand/assembly/piece-4.png',
      offset: { x: -140, y: 55 },
      delay: 750,
    },
  ];

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none group ${className}`}
      style={{ width: `${size}px` }}
    >
      {/* Container with Orbits and Glow */}
      <div
        className="relative flex items-center justify-center cursor-pointer"
        style={{ width: `${size}px`, height: `${size}px` }}
        onClick={handleReplay}
        title="Clique para repetir a animação de montagem"
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          className="absolute rounded-full pointer-events-none transition-opacity duration-1000"
          style={{
            width: `${size * 1.5}px`,
            height: `${size * 1.5}px`,
            background: 'radial-gradient(circle, rgba(13, 170, 130, 0.18) 0%, transparent 68%)',
            filter: 'blur(20px)',
            opacity: isAssembled ? 1 : 0.2,
          }}
        />

        {/* Orbits matching Slide 05 */}
        {showOrbits && (
          <>
            {/* Orbit 1 - Inner Dashed */}
            <div
              className="absolute rounded-full border border-emerald-500/25 pointer-events-none animate-[spin_35s_linear_infinite]"
              style={{
                width: `${size * 1.22}px`,
                height: `${size * 1.22}px`,
                borderStyle: 'dashed',
              }}
            />

            {/* Orbit 2 - Middle Solid Thin */}
            <div
              className="absolute rounded-full border border-emerald-600/15 pointer-events-none"
              style={{
                width: `${size * 1.45}px`,
                height: `${size * 1.45}px`,
              }}
            />

            {/* Orbit 3 - Outer Dotted Slow Reverse */}
            <div
              className="absolute rounded-full border border-emerald-400/20 pointer-events-none animate-[spin_55s_linear_infinite_reverse]"
              style={{
                width: `${size * 1.68}px`,
                height: `${size * 1.68}px`,
                borderStyle: 'dotted',
              }}
            />
          </>
        )}

        {/* 4 Assembly Pieces Container */}
        <div
          className="relative w-full h-full filter drop-shadow-[0_15px_20px_rgba(0,0,0,0.15)] group-hover:scale-105 transition-transform duration-500"
          style={{ width: `${size}px`, height: `${size}px` }}
        >
          {pieces.map((piece, index) => {
            const assembled = isAssembled;
            const translateX = assembled ? '0px' : `${piece.offset.x}px`;
            const translateY = assembled ? '0px' : `${piece.offset.y}px`;
            const opacity = assembled ? 1 : 0;
            const scale = assembled ? 1 : 0.82;
            const blur = assembled ? 'blur(0px)' : 'blur(7px)';

            return (
              <div
                key={`${key}-${index}`}
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{
                  transform: `translate(${translateX}, ${translateY}) scale(${scale})`,
                  opacity,
                  filter: blur,
                  transition: `all 1150ms cubic-bezier(0.16, 1, 0.3, 1) ${piece.delay}ms`,
                }}
              >
                <Image
                  src={piece.src}
                  alt={`Peça ${index + 1}`}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Caption & Replay Trigger */}
      {showCaption && (
        <div className="mt-3 flex flex-col items-center gap-1 z-10">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-mono font-bold tracking-[0.25em] text-[#004b38] uppercase">
              L / J / R
            </span>
            <button
              onClick={handleReplay}
              type="button"
              className="opacity-50 hover:opacity-100 hover:text-emerald-600 transition-opacity p-0.5"
              title="Repetir montagem"
            >
              <svg className="w-3 h-3 text-[#004b38]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
          <span className="text-[10px] font-mono text-black/40 uppercase tracking-widest">
            Montagem Geométrica
          </span>
        </div>
      )}
    </div>
  );
}
