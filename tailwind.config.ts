import type { Config } from 'tailwindcss';
import lineClamp from '@tailwindcss/line-clamp';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#F8FAFC',
          light: '#FFFFFF',
          dark: '#0A1628',
          card: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#2B7FE0',
          light: '#5098E8',
          dark: '#1A5FB0',
          mint: '#4ECDC4',
          gold: '#D4A853',
        },
        text: {
          primary: '#1A2236',
          secondary: '#5A6880',
          muted: '#8A95A8',
          light: '#F8FAFC',
        },
        border: {
          DEFAULT: '#E2E8F0',
        },
      },
      fontFamily: {
        manrope: ['var(--font-manrope)', 'Manrope', 'system-ui', 'sans-serif'],
        inter: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'pulse-shadow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(43, 127, 224, 0.4)' },
          '50%': { boxShadow: '0 0 0 15px rgba(43, 127, 224, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'pulse-shadow': 'pulse-shadow 2s infinite',
        float: 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [lineClamp],
} satisfies Config;
