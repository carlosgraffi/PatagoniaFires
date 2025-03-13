import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    hmr: {
      overlay: true,
    },
    allowedHosts: [
      'localhost',
      '.replit.dev',
      'ayudapatagonia.replit.app',
      'ayudapatagonia.ar'
    ]
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  }
})