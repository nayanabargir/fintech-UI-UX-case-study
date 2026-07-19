import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/fintech-UI-UX-case-study/',
  plugins: [react()],
  server: { port: 5180, open: false },
})
