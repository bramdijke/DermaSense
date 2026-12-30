// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// GitHub Pages: de site staat op https://bramdijke.github.io/DermaSense/.
	site: 'https://bramdijke.github.io',
	base: '/DermaSense',
	vite: {
		build: {
			// De CSS-minifier voegt `animation` en `animation-timeline` samen tot één
			// shorthand (`animation: ... view()`). Browsers keuren die af, waardoor de
			// scroll-animaties (o.a. de woorden bij "Ik werk bewust") in de build niet werken.
			cssMinify: false,
		},
	},
	// Fonts worden bij de build gedownload en vanaf de eigen site geserveerd
	// (geen render-blokkerende stylesheet van Google, wel preload).
	fonts: [
		{
			provider: fontProviders.google(),
			// Secundair font: humanistische slab-serif die lijkt op de letters van het logo.
			// Voor serifkoppen en de cursieve *accentwoorden* (Google Fonts, OFL: gratis, ook commercieel).
			name: 'Bitter',
			cssVariable: '--font-serif',
			weights: ['300 700'],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.google(),
			// Sans voor koppen, lopende tekst, knoppen en navigatie (gratis alternatief voor PP Mori, OFL).
			name: 'Hanken Grotesk',
			cssVariable: '--font-sans',
			weights: ['400 700'],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
	],
});
