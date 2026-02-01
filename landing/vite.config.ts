import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  define: {
    'import.meta.env.VITE_FRONTEND_URL': JSON.stringify('http://localhost:3000')
  }
})
