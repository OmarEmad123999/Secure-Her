import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          /*
           * PDF generation libraries (jspdf + html2canvas) are only used
           * on the certificate/completion pages. Splitting them avoids loading
           * ~560 KB of PDF code on every page visit.
           */
          'pdf-libs': ['jspdf', 'html2canvas'],
          /*
           * React + React-DOM are the largest stable dependency —
           * separate chunk improves long-term cache hit rate.
           */
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        }
      }
    }
  }
})
