/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Clean Design System ─────────────────────────────
        // Sidebar / Nav
        nav: {
          bg: '#111827',
          hover: '#1f2937',
          active: '#1d4ed8',
          text: '#9ca3af',
          'text-active': '#ffffff',
        },
        // App surfaces
        app: {
          bg: '#f1f5f9',
          surface: '#ffffff',
          border: '#e2e8f0',
          'border-subtle': '#f1f5f9',
          muted: '#64748b',
          text: '#0f172a',
          'text-secondary': '#475569',
        },
        // Map (Google Maps night palette)
        map: {
          bg: '#242f3e',
          road: '#38414e',
          'road-highlight': '#4a5568',
          label: '#8d9199',
          water: '#17263c',
          park: '#1e2b1e',
        },
        // Google Maps Blue
        primary: {
          DEFAULT: '#1a73e8',
          light: '#4285f4',
          dark: '#1557b0',
          bg: '#e8f0fe',
          'bg-hover': '#d2e3fc',
        },
        // Emergency
        emergency: {
          DEFAULT: '#ea4335',
          light: '#f87171',
          dark: '#c62828',
          bg: '#fef2f0',
          'bg-border': '#fecaca',
        },
        // Traffic status
        traffic: {
          clear: '#34a853',    // Google green
          slow: '#fbbc04',     // Google yellow
          moderate: '#fa7b17', // Google orange
          heavy: '#ea4335',    // Google red
          critical: '#9c27b0', // Purple
        },
        // Signal
        signal: {
          ready: '#34a853',
          preparing: '#fbbc04',
          blocked: '#ea4335',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Google Sans', 'Roboto', 'system-ui', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '14px' }],
        xs: ['11px', { lineHeight: '16px' }],
        sm: ['12px', { lineHeight: '18px' }],
        base: ['13px', { lineHeight: '20px' }],
        md: ['14px', { lineHeight: '20px' }],
        lg: ['16px', { lineHeight: '24px' }],
        xl: ['18px', { lineHeight: '28px' }],
      },
      boxShadow: {
        'float': '0 2px 8px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.1)',
        'float-lg': '0 4px 20px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.08)',
        'popup': '0 8px 32px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.1)',
        'inner-soft': 'inset 0 1px 3px rgba(0,0,0,0.06)',
      },
      animation: {
        'pulse-dot': 'pulse-dot 1.5s ease-in-out infinite',
        'slide-up': 'slide-up 0.25s ease-out',
        'slide-in-right': 'slide-in-right 0.25s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'ambulance-float': 'ambulance-float 2s ease-in-out infinite',
        'ping-slow': 'ping 2.5s cubic-bezier(0,0,0.2,1) infinite',
        'draw-route': 'draw-route 1.2s ease-out forwards',
        'signal-blink': 'signal-blink 1s ease-in-out infinite',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.85)' },
        },
        'slide-up': {
          from: { transform: 'translateY(16px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'ambulance-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-2px)' },
        },
        'draw-route': {
          to: { strokeDashoffset: '0' },
        },
        'signal-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
    },
  },
  plugins: [],
}
