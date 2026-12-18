import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Project Pages URL: https://idangeller.github.io/first-notes/
  base: '/first-notes/',
  plugins: [react()],
})
