import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// ✅ Updated config for Netlify deployment
export default defineConfig({
  base: './', // <-- This ensures correct asset paths when deployed
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    outDir: 'dist', // default, but included for clarity
    sourcemap: true, // helps debug deployment issues
  },
})
