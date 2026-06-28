import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Org root site (llmevalcore.github.io) serves from '/'
export default defineConfig({
  base: '/',
  plugins: [react()],
})
