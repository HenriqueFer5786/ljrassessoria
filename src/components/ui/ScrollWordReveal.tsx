'use client';

import React from 'react';

type Props = {
  text: string;
  active: boolean;
  startDelay?: number;
  speed?: number;
  className?: string;
};

export function ScrollWordReveal({
  text,
  active,
  startDelay = 0,
  speed = 30,
  className = '',
}: Props) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className={`inline-block mr-[0.25em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            active ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-2.5 blur-[4px]'
          }`}
          style={{
            transitionDelay: active ? `${startDelay + i * speed}ms` : '0ms',
            willChange: 'transform, opacity, filter',
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
