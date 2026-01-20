const colors = require('tailwindcss/colors')

import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		colors: {
				white: colors.white,
				zinc: colors.zinc,
				primary: {
					50: '#ffce91',
					100: '#ffc47a',
					200: '#ffba64',
					300: '#ffb14e',
					400: '#ffa738',
					500: '#ffa738',
					600: '#ff9d22',
					700: '#e68d1f',
					800: '#e68d1f',
					900: '#cc7e1b',
				}
		},
		extend: {
			fontFamily: {
				sans: ['Inter', ...defaultTheme.fontFamily.sans],
			  },
			fontWeight: {
				normal: '400',
				medium: '500',
				semibold: '600',
				bold: '700',
				extrabold: '800',
			}
		},
	},
	plugins: [],
}
