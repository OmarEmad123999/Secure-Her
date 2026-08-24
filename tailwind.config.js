/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6C63FF',
        'primary-dark': '#5a4ddd',
        'primary-light': '#8b79ff',
        secondary: '#8B5CF6',
        'secondary-dark': '#7a42e8',
        accent: '#FF7A90',
        'accent-dark': '#e35f77',
        background: '#FAFAFF',
        surface: '#FFFFFF',
        'surface-secondary': '#F4F2FF',
        'text-primary': '#1E1B4B',
        'text-secondary': '#4F4A7F',
        'text-tertiary': '#7F79A4',
        border: '#E8E6F5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs:   ['0.75rem',  { lineHeight: '1rem' }],
        sm:   ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem',     { lineHeight: '1.5rem' }],
        lg:   ['1.125rem', { lineHeight: '1.75rem' }],
        xl:   ['1.25rem',  { lineHeight: '1.75rem' }],
        '2xl':['1.5rem',   { lineHeight: '2rem' }],
        '3xl':['1.875rem', { lineHeight: '2.25rem' }],
        '4xl':['2.25rem',  { lineHeight: '2.5rem' }],
      },
      spacing: {
        xs:  '0.5rem',
        sm:  '0.75rem',
        md:  '1rem',
        lg:  '1.5rem',
        xl:  '2rem',
        '2xl':'2.5rem',
        '3xl':'3rem',
        '4xl':'4rem',
      },
      borderRadius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
        sm: '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px 0 rgba(0,0,0,0.06)',
        md: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
        lg: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
      },
      /* named text styles referenced via @apply in CSS */
      minHeight: {
        screen: '100vh',
      },
    },
  },
  plugins: [],
}
