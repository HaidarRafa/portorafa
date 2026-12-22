import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
    site: 'https://www.hirafa.web.id',
    output: 'static',
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: 'Instrument Serif',
            cssVariable: '--font-display',
            weights: [400],
            styles: ['normal', 'italic'],
            subsets: ['latin'],
            fallbacks: ['Georgia', 'serif'],
        },
        {
            provider: fontProviders.fontsource(),
            name: 'DM Sans',
            cssVariable: '--font-body',
            weights: ['100 900'],
            styles: ['normal'],
            subsets: ['latin'],
            fallbacks: ['system-ui', 'sans-serif'],
        },
        {
            provider: fontProviders.fontsource(),
            name: 'IBM Plex Mono',
            cssVariable: '--font-mono',
            weights: [400, 500],
            styles: ['normal'],
            subsets: ['latin'],
            fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        },
    ],
});
