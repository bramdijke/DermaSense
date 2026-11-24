// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Fonts worden bij de build gedownload en vanaf de eigen site geserveerd
	// (geen render-blokkerende stylesheet van Google, wel preload).
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Fraunces',
			cssVariable: '--font-fraunces',
			weights: ['300 600'],
			// Recht voor het etiket, cursief voor de accentwoorden.
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['Georgia', 'serif'],
			options: {
				experimental: {
					variableAxis: { opsz: [[9, 144]], SOFT: [[0, 100]] },
				},
			},
		},
		{
			provider: fontProviders.google(),
			// Moderne grotesk voor koppen en tekst; Fraunces cursief is het accent.
			name: 'Instrument Sans',
			cssVariable: '--font-instrument-sans',
			weights: ['400 700'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
	],
});
