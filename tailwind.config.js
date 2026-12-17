/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'camo-black': '#0a0a0a',
        'camo-dark': '#111411',
        'camo-olive': '#3d4a2e',
        'camo-olive-light': '#4f6038',
        'camo-tan': '#b8a07a',
        'camo-tan-light': '#d4c09a',
        'camo-gold': '#c9a84c',
        'camo-gold-light': '#e0bf6f',
        'camo-green': '#5a6b3a',
        'camo-brown': '#6b5234',
        'camo-cream': '#f2ead8',
        'camo-warm': '#1a1a12',
      },
      fontFamily: {
        'heading': ['Rajdhani', 'sans-serif'],
        'body': ['DM Sans', 'sans-serif'],
        'mono': ['Share Tech Mono', 'monospace'],
      },
      backgroundImage: {
        'camo-gradient': 'linear-gradient(135deg, #0a0a0a 0%, #1a2010 30%, #2a3520 60%, #111411 100%)',
        'gold-gradient': 'linear-gradient(135deg, #c9a84c, #e0bf6f)',
        'hero-gradient': 'linear-gradient(to right, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.75) 50%, rgba(10,10,10,0.4) 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'gold': '0 0 20px rgba(201,168,76,0.3)',
        'gold-lg': '0 0 40px rgba(201,168,76,0.4)',
        'camo': '0 4px 20px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}
