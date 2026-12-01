import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The Django backend runs on http://localhost:8000. During development the
// Vite server proxies /api to it so the frontend can use relative URLs.
export default defineConfig({
  // Relative asset paths let the built app load correctly no matter which
  // sub-path it is hosted under (e.g. GitHub Pages project sites).
  base: './',
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
