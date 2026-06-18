/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,html}'],
  theme: {
    extend: {
      colors: {
        bg: '#F6F1E8',
        'bg-secondary': '#EDE4D5',
        surface: '#FBF7EF',
        text: '#1E1B18',
        'text-muted': '#625A50',
        accent: '#8A4F32',
        'accent-deep': '#314B42',
        line: '#D8CCBA',
        cta: '#24201C'
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        ui: ['Plus Jakarta Sans', 'Aptos Display', 'Segoe UI', 'sans-serif'],
        body: ['Manrope', 'Segoe UI', 'sans-serif']
      },
      borderRadius: {
        xs: '6px',
        sm: '10px',
        md: '16px',
        lg: '24px',
        pill: '999px'
      },
      boxShadow: {
        soft: '0 24px 70px rgba(30, 27, 24, 0.08)'
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};
