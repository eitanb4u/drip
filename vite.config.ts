import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths, so the same build works at / and at /drip/ on GitHub Pages.
  base: './',
  plugins: [react()],
})
