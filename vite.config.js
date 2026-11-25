import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`        → normal multi-file build in dist/ (deploy to Netlify, Vercel, GitHub Pages…)
// `npm run build:single` → one self-contained dist-single/index.html (handy for sharing as a single file)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: { chunkSizeWarningLimit: 800, ...(mode === 'single' ? { outDir: 'dist-single' } : {}) },
}))
