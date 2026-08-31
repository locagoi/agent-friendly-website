import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

// Static output by default — no server, no build-time secrets, deployable to
// any static host (Cloudflare Pages, Netlify, Render, GitHub Pages, ...).
export default defineConfig({
  site: 'https://example.com',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
})
