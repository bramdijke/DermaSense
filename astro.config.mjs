// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Fonts worden bij de build gedownload en vanaf de eigen site geserveerd
	// (geen render-blokkerende stylesheet van Google, wel preload).
	fonts: [
		{
			provider: fontProviders.fontshare(),
			// Hoofdfont voor koppen en grote statements (https://www.fontshare.com/fonts/zodiak).
			name: 'Zodiak',
			cssVariable: '--font-zodiak',
			weights: ['400'],
			// Cursief voor het accentwoord in de hero.
			styles: ['normal', 'italic'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.google(),
			// Subfont voor lopende tekst, knoppen en navigatie.
			name: 'Inter',
			cssVariable: '--font-inter',
			weights: ['400 700'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
	],
});
