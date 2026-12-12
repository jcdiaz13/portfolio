import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' permite desplegar en GitHub Pages, Firebase Hosting o Netlify sin tocar rutas
export default defineConfig({
  plugins: [react()],
  base: './',
})
