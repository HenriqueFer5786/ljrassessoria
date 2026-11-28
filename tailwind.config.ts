import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          bg: '#ececea',
          dark: '#111111',
          card: '#0a0a0a',
          accent: '#ff5a3d',
          emerald: '#0daa82',
          forest: '#004b38',
        },
      },
      fontFamily: {
        urbanist: ['var(--font-urbanist)', 'Urbanist', 'system-ui', 'sans-serif'],
        caveat: ['var(--font-caveat)', 'Caveat', 'cursive'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
