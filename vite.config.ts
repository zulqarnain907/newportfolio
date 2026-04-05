import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Vendor: node_modules split by package
          if (id.includes('node_modules/react-dom'))   return 'react-dom'
          if (id.includes('node_modules/react-router')) return 'react-router'
          if (id.includes('node_modules/framer-motion')) return 'framer'
          if (id.includes('node_modules/lucide-react')) return 'icons'
          if (id.includes('node_modules/react'))        return 'react'
          if (id.includes('node_modules/'))             return 'vendor'
        },
      },
    },
  },
})