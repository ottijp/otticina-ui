import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: 'src/styles',
  build: {
    emptyOutDir: false,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: () => 'index.js',
      cssFileName: 'styles/components',
    },
    rollupOptions: {
      external: (id) =>
        id === 'react' ||
        id.startsWith('react/') ||
        id === 'react-dom' ||
        id.startsWith('react-dom/') ||
        id === 'lucide-react' ||
        id.startsWith('lucide-react/'),
    },
  },
})
