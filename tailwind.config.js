/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
	theme: {
		extend: {
			colors: {
				 navy: {
          50: '#e6e8ff',
          100: '#d0d5ff',
          200: '#a1abff',
          300: '#7280ff',
          400: '#4356ff',
          500: '#142bff',
          600: '#1023cc',
          700: '#0c1a99',
          800: '#081266',
          900: '#040933',
        },
				
				primary: '#0b1e3d', // navy
				accent: '#d4af37',  // gold
				neutralBg: '#f5f7fb',
				ink: '#0f172a'
			},
			borderRadius: {
				'xl': '1rem',
				'2xl': '1.25rem'
			},
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
				display: ['"Playfair Display"', 'Inter', 'ui-sans-serif', 'system-ui']
			}
		},
	},
	plugins: [
		require('@tailwindcss/forms')
	],
}


