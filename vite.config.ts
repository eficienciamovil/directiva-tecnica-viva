import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    global: 'globalThis',
  },
  preview: {
    port: parseInt(process.env.PORT ?? '4173'),
    host: true,
    allowedHosts: 'all',
  },
})
