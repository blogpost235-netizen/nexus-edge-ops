import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  // 相对路径产物：既能本地直接打开 dist/index.html，也能部署在 GitHub Pages 子路径下
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    // three.js 被拆成单独的异步 chunk，这里只影响构建告警阈值
    chunkSizeWarningLimit: 900,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
