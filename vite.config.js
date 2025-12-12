import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default {
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000 // Increase limit to 1000 kB
  }
}