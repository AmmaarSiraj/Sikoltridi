import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path' // Butuh 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  
  // Tentukan root frontend
  root: path.resolve(__dirname, 'client'), 

  // Atur folder build
  build: {
    // Output build akan disimpan di folder 'dist' di root proyek
    outDir: path.resolve(__dirname, 'dist'),
    // Kosongkan folder 'dist' sebelum build
    emptyOutDir: true, 
  },

  // Atur proxy untuk development
  server: {
    proxy: {
      // Semua permintaan ke '/api' akan diteruskan ke server backend
      '/api': {
        target: 'http://localhost:5000', // Ganti 5000 dengan port backend Anda
        changeOrigin: true,
      },
      // Anda juga perlu proxy untuk folder 'uploads'
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})