module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Desert Night to Dawn Palette - Inspired by Saudi landscape
        'desert': {
          sand: '#E7DCC8',
          dune: '#C9A86A',
          amber: '#D97706',
          sunset: '#EA580C',
        },
        'saudi': {
          teal: '#0F766E',
          'teal-dark': '#115E59',
          burgundy: '#881337',
          'burgundy-dark': '#4C0519',
          gold: '#CA8A04',
          'gold-light': '#EAB308',
        },
        'night': {
          sky: '#0C1E3A',
          'sky-light': '#1E3A5F',
          stars: '#E2E8F0',
        },
        'heritage': {
          turquoise: '#14B8A6', // Islamic tile color
          coral: '#F97316',
          'deep-blue': '#0E7490',
        },
      },
      fontFamily: {
        // Distinctive typography inspired by Arabic calligraphy and Saudi heritage
        'display': ['Amiri', 'serif'], // Arabic-inspired elegant serif for headlines
        'body': ['Cairo', 'sans-serif'], // Modern Arabic typeface for body
        'accent': ['Bebas Neue', 'sans-serif'], // Bold statements and numbers
        'arabic': ['Amiri', 'Cairo', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.8s ease-out forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'reveal': 'reveal 1.2s ease-out forwards',
        'pattern-rotate': 'patternRotate 60s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(-40px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        shimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        reveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        patternRotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(202, 138, 4, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(202, 138, 4, 0.6)' },
        },
      },
      backgroundImage: {
        'desert-gradient': 'linear-gradient(135deg, #E7DCC8 0%, #C9A86A 50%, #D97706 100%)',
        'night-gradient': 'linear-gradient(180deg, #0C1E3A 0%, #1E3A5F 100%)',
        'saudi-gradient': 'linear-gradient(135deg, #0F766E 0%, #881337 50%, #CA8A04 100%)',
        'dawn-gradient': 'linear-gradient(to right, #0C1E3A 0%, #D97706 50%, #CA8A04 100%)',
        'geometric-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23CA8A04' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'islamic-pattern': "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0L93.3 25v50L50 100 6.7 75V25z' fill='none' stroke='%230F766E' stroke-opacity='0.08' stroke-width='1'/%3E%3Cpath d='M50 20L73.3 33.3v26.7L50 73.3 26.7 60V33.3z' fill='none' stroke='%23CA8A04' stroke-opacity='0.06' stroke-width='1'/%3E%3C/svg%3E\")",
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}