/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'minimal-black': '#000000',
        'minimal-white': '#FFFFFF',
        'minimal-grey': '#F5F5F5',
        'minimal-grey-dark': '#333333',
        'minimal-grey-medium': '#999999',
      },
      fontFamily: {
        'minimal': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
