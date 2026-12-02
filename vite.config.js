import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Share previews (WhatsApp, Instagram, iMessage...) need an ABSOLUTE image URL.
// This fills %SITE_URL% in index.html when the site is built:
//   1. SITE_URL (set it in Vercel -> Settings -> Environment Variables) if you have a custom domain, else
//   2. Vercel's own production domain (set automatically), else
//   3. the fallback below.
const FALLBACK = 'https://vysyarajus-wedding-invitation.vercel.app'
const siteUrl = () => {
  const u = process.env.SITE_URL || process.env.VITE_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || ''
  const full = u ? (/^https?:\/\//.test(u) ? u : `https://${u}`) : FALLBACK
  return full.replace(/\/+$/, '')
}

// base './' lets the built site work from any sub-folder (Netlify, GitHub Pages, etc.)
export default defineConfig({
  base: './',
  plugins: [
    react(),
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl()) },
  ],
})
