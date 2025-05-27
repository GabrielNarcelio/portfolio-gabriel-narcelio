import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
    minify: 'terser',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          // Separa componentes grandes em chunks
          projects: ['./src/sections/Projects/Projects.jsx'],
          skills: ['./src/sections/Skills/Skills.jsx'],
        },
      },
    },
    sourcemap: false,
    // Limpa o diretório de build antes de construir
    emptyOutDir: true,
  },
  server: {
    // Habilita compressão
    compress: true,
  },
})
