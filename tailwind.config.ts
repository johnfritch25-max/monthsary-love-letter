import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Premium color palette
        lavender: {
          50: '#F7F2FF',
          100: '#F0E6FF',
          200: '#E1CCFF',
          300: '#C4B5FD',
        },
        blush: {
          50: '#FFEAF4',
          100: '#FFD6E9',
          200: '#FFADD3',
          300: '#F472B6',
        },
        cream: {
          50: '#FFF9F7',
          100: '#FFF2ED',
          200: '#FDE5DB',
          300: '#FBD7C9',
        },
        gold: {
          50: '#FDF4E7',
          100: '#FAE9CF',
          200: '#F5D39F',
          300: '#E7C97F',
        },
        charcoal: {
          500: '#666666',
          700: '#444444',
          900: '#222222',
        },
      },
      fontFamily: {
        'great-vibes': ['Great Vibes', 'cursive'],
        'cormorant': ['Cormorant Garamond', 'serif'],
        'playfair': ['Playfair Display', 'serif'],
      },
      animation: {
        'gradient-shift': 'gradientShift 30s ease infinite',
        'float-slow': 'float 20s infinite linear',
        'twinkle-soft': 'twinkle 4s infinite ease-in-out',
        'fall-gentle': 'fall 15s infinite linear',
        'heartbeat-soft': 'heartbeat 2s ease-in-out infinite',
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s cubic-bezier(0.23, 1, 0.320, 1) forwards',
        'trail': 'trail 1s ease-out forwards',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.23, 1, 0.320, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;