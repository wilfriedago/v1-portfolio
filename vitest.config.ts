/// <reference types="vitest" />

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    name: 'v2-portfolio',
    environment: 'happy-dom',
    watch: false,
    coverage: {
      enabled: false,
      clean: true,
      reportsDirectory: 'coverage'
    },
    alias: {
      '@/': new URL('./src/', import.meta.url).pathname
    },
    include: ['**/*.test.?(c|m)[jt]s?(x)']
  }
})
