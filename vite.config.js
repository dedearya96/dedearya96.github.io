import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import portfolioMeta from './plugins/portfolio-meta.js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), portfolioMeta()],
  base: '/',
})
