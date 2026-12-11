import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    proxy: {
      '/catalog.js': 'http://127.0.0.1:8190',
      '/media': 'http://127.0.0.1:8190',
    },
  },
})
