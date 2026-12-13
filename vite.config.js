import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/quickbikefix/', // Uncomment for redirecting to another URL
  build: {
    outDir: 'docs'
  }
})
