/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // --- AutoMalX design tokens ---
        // Deep slate-navy rather than pure black: reads as "monitoring
        // console" rather than generic dark-mode default.
        void: '#0A0E16',
        panel: '#12172380',
        'panel-solid': '#121723',
        'panel-raised': '#1A2130',
        border: {
          subtle: '#232B3D',
          strong: '#334059',
        },
        text: {
          primary: '#E7EAF2',
          muted: '#8B93A8',
          faint: '#5B6478',
        },
        // Signal = the platform's primary accent (actions, focus, links).
        signal: {
          DEFAULT: '#4FD8D1',
          dim: '#2F9C97',
          bright: '#7EEAE4',
        },
        // Severity scale — this IS the app's real data language and
        // becomes the visual signature once threat scoring (Module 12)
        // lands: every risk indicator across the app reuses these three.
        severity: {
          low: '#4FD8D1',
          medium: '#F0A83D',
          high: '#F0555F',
        },
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 0 0 1px #232B3D, 0 20px 40px -20px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
}
