/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // APEX Design System
        navy: {
          950: '#060d1a',
          900: '#0a1628',
          800: '#0f1f3d',
          700: '#162952',
          600: '#1e3a6e',
          500: '#254d8e',
        },
        apex: {
          blue: '#2563eb',
          'blue-bright': '#3b82f6',
          'blue-dim': '#1d4ed8',
        },
        emergency: {
          red: '#ef4444',
          'red-bright': '#f87171',
          'red-dim': '#dc2626',
          'red-glow': 'rgba(239, 68, 68, 0.15)',
        },
        traffic: {
          clear: '#22c55e',
          slow: '#f59e0b',
          moderate: '#f97316',
          heavy: '#ef4444',
          critical: '#7c3aed',
        },
        signal: {
          green: '#22c55e',
          yellow: '#f59e0b',
          red: '#ef4444',
          ready: '#22c55e',
          preparing: '#f59e0b',
          blocked: '#ef4444',
          cleared: '#22c55e',
        },
        surface: {
          DEFAULT: '#0f1f3d',
          card: '#0d1b36',
          elevated: '#162952',
          border: '#1e3a6e',
          'border-dim': '#1a3060',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-emergency': 'pulse-emergency 1.5s ease-in-out infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'slide-in-bottom': 'slide-in-bottom 0.3s ease-out',
        'fade-in': 'fade-in 0.4s ease-out',
        'draw-path': 'draw-path 2s ease-in-out forwards',
        'ambulance-move': 'ambulance-move 4s ease-in-out infinite',
        'signal-blink': 'signal-blink 1s ease-in-out infinite',
      },
      keyframes: {
        'pulse-emergency': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-in-bottom': {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'ambulance-move': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(4px)' },
        },
        'signal-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
      },
      backgroundImage: {
        'apex-grid': "radial-gradient(circle, rgba(37, 99, 235, 0.08) 1px, transparent 1px)",
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'emergency': '0 0 20px rgba(239, 68, 68, 0.3)',
        'blue-glow': '0 0 20px rgba(37, 99, 235, 0.2)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
        'elevated': '0 8px 32px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
