import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Build targets (see .env and .env.firebase):
//   npm run build           -> GitHub Pages, served from /My_Portfolio_Site/
//   npm run build:firebase  -> Firebase Hosting, served from the site root
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), tailwindcss()],
    build: { sourcemap: false, chunkSizeWarningLimit: 600 },
  }
})
