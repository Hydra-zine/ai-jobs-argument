import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace 'ai-jobs-argument' with your actual GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: '/ai-jobs-argument/',
})
