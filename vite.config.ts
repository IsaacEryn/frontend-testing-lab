/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',          // 브라우저 DOM 흉내
    globals: true,                 // it/expect를 import 없이
    setupFiles: './src/test/setup.ts',
    css: false,
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'], // E2E는 Playwright 몫
    coverage: { provider: 'v8', reporter: ['text', 'html'] },
  },
})
