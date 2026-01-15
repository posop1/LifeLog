import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api/users': {
        target: 'http://localhost:3001',
        changeOrigin: true
      },
      '/api/products': {
        target: 'http://localhost:3002',
        changeOrigin: true
      },
      '/api/orders': {
        target: 'http://localhost:3003',
        changeOrigin: true
      }
    }
  }
})
