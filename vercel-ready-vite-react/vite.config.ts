import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // For Vercel root deployment, default base is fine.
  // If you ever host under a subpath (e.g., GitHub Pages), set: base: './'
})
