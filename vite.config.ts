import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts', 
      name: 'rffp',
      fileName: (format) => `rffp.${format}.js`,
    },
    rollupOptions: {
      external: [],
    },
  },
})