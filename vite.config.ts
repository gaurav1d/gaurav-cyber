import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative assets also work when the site is published under a GitHub repository path.
  base: './',
})
