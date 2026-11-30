'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface AuraLogoAssemblyProps {
  className?: string;
  size?: number; // size in px (default 240)
  showOrbits?: boolean;
}

export function AuraLogoAssembly({
  className = '',
  size = 220,
  showOrbits = true,
}: AuraLogoAssemblyProps) {
  const dimension = (multiplier = 1) => `calc(var(--assembly-responsive-size, ${size}px) * ${multiplier})`;
  const [isAssembled, setIsAssembled] = useState(false);
  const [key, setKey] = useState(0); // For triggering replay

  useEffect(() => {
    // Start assembly sequence on mount
    const timer = setTimeout(() => {
      setIsAssembled(true);
    }, 120);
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
      className={`relative flex items-center justify-center select-none group ${className}`}
      style={{ width: dimension(), height: dimension() }}
      onClick={handleReplay}
      title="Clique para repetir a animação de montagem"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="absolute rounded-full pointer-events-none transition-opacity duration-1000"
        style={{
          width: dimension(1.55),
          height: dimension(1.55),
          background: 'radial-gradient(circle, rgba(13, 170, 130, 0.22) 0%, transparent 68%)',
          filter: 'blur(22px)',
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
              width: dimension(1.25),
              height: dimension(1.25),
              borderStyle: 'dashed',
            }}
          />

          {/* Orbit 2 - Middle Solid Thin */}
          <div
            className="absolute rounded-full border border-emerald-600/15 pointer-events-none"
            style={{
              width: dimension(1.48),
              height: dimension(1.48),
            }}
          />

          {/* Orbit 3 - Outer Dotted Slow Reverse */}
          <div
            className="absolute rounded-full border border-emerald-400/20 pointer-events-none animate-[spin_55s_linear_infinite_reverse]"
            style={{
              width: dimension(1.7),
              height: dimension(1.7),
              borderStyle: 'dotted',
            }}
          />
        </>
      )}

      {/* 4 Assembly Pieces Container */}
      <div
        className="relative w-full h-full filter drop-shadow-[0_15px_22px_rgba(0,0,0,0.18)] group-hover:scale-105 transition-transform duration-500 cursor-pointer"
        style={{ width: dimension(), height: dimension() }}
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
  );
}
