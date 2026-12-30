import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://shvetdental.com',
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  devToolbar: { enabled: false },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Cormorant Garamond',
      cssVariable: '--font-display',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/cormorant-garamond.woff2'], weight: '300 700', style: 'normal', display: 'swap' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-text',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/plus-jakarta-sans.woff2'], weight: '200 800', style: 'normal', display: 'swap' }],
      },
    },
  ],
  // Scripts stay in their own files so that the security policy can forbid inline scripts.
  vite: { build: { assetsInlineLimit: 0, cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] } },
});
