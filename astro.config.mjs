// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Fonts worden bij de build gedownload en vanaf de eigen site geserveerd
	// (geen render-blokkerende stylesheet van Google, wel preload).
	fonts: [
		{
			provider: fontProviders.google(),
			// Hoofdfont voor koppen en grote statements. Heeft maar één gewicht.
			name: 'Belleza',
			cssVariable: '--font-belleza',
			weights: ['400'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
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
