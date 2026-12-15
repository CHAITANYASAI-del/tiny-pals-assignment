import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// Builds the private reader dashboard into the deployed site at /track.
export default defineConfig({
  base: '/track/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  build: { outDir: '../deliverable/track', emptyOutDir: true },
})
