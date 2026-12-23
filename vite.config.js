import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // index.html = the homepage (plain HTML, since 2026-12-23); app.html = the React pages
  // (/pakket, /start, /korting, /privacy, /voorwaarden), see the last redirect in netlify.toml.
  build: { rollupOptions: { input: ['index.html', 'app.html', 'reviews.html'] } },
  server: {
    port: 3000,
  },
})
