import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Memastikan semua elemen tetap lancip (0px)
    borderRadius: {
      none: '0px',
      sm: '0px',
      DEFAULT: '0px',
      md: '0px',
      lg: '0px',
      xl: '0px',
      '2xl': '0px',
      '3xl': '0px',
      full: '0px',
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: '#00105B',
          deep: '#000B42',
        },
        indigo: {
          DEFAULT: '#6061B6',
        },
        lavender: {
          DEFAULT: '#C9B5E0',
        },
        cream: {
          50: '#FCF9EC',
          100: '#FCF9EC',
          200: '#FCF9EC',
          DEFAULT: '#FCF9EC',
          300: '#F3EFE0',
          400: '#E5DFC8',
          card: '#FCF9EC',
          dark: '#E5DFC8',
        },
        // Alias kompatibilitas untuk halaman sub-modul yang sudah ada
        teal: {
          DEFAULT: '#6061B6',
          light: '#C9B5E0',
          dark: '#00105B',
          deep: '#00105B',
          hover: '#00105B',
          soft: '#EFEBF7',
        },
        pink: {
          DEFAULT: '#C9B5E0',
          light: '#DDD0EC',
          soft: '#F4EFFA',
          hover: '#6061B6',
          glow: 'rgba(201, 181, 224, 0.28)',
        },
        charcoal: {
          900: '#00105B',
          800: '#0A1C6E',
          700: '#1D2F85',
          600: '#354596',
          500: '#5361A8',
          300: '#9BA3CC',
          100: '#D8DCF0',
        },
      },
      boxShadow: {
        'brutal-navy': '6px 6px 0px #00105B',
        'brutal-navy-md': '5px 5px 0px #00105B',
        'brutal-navy-sm': '3px 3px 0px #00105B',
        'brutal-teal': '5px 5px 0px #00105B',
        'brutal-teal-sm': '3px 3px 0px #00105B',
        'brutal-teal-lg': '6px 6px 0px #00105B',
        'brutal-pink': '4px 4px 0px #6061B6',
        'brutal-pink-sm': '2px 2px 0px #6061B6',
        'brutal-dark': '5px 5px 0px #00105B',
        'brutal-hover': '2px 2px 0px #00105B',
      },
      fontFamily: {
        mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderWidth: {
        '1.5': '1.5px',
        '3': '3px',
      },
    },
  },
  plugins: [],
};

export default config;