import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/salary-mool-fish/', // GitHub Pages 仓库名称
  server: {
    port: 5173,         // 保留原端口
    host: true,         // 允许外部访问
    open: true         // 自动打开浏览器
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
})
