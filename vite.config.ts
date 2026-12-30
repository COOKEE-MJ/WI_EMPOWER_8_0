import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/WI_EMPOWER_8_0/',
  plugins: [react(), tailwindcss()],
})
