/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: '#0B0B0D',
        surface: '#111113',
        'surface-elevated': '#1A1A1D',
        primary: '#3B82F6',
        success: '#10B981',
        destructive: '#EF4444',
        muted: '#2A2A2E',
        'muted-fg': '#A1A1AA',
      },
      borderRadius: {
        lg: '14px',
        md: '10px',
        sm: '6px',
      },
      boxShadow: {
        glow: '0 0 25px rgba(59,130,246,0.35)',
        'card': '0 0 20px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
}
