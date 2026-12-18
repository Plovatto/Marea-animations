import { defineConfig } from 'vitest/config'
import { localizedSeo } from './vite.seo'

const library = {
  build: {
    target: 'es2020',
    sourcemap: true,
    lib: {
      entry: {
        index: 'src/index.ts',
        element: 'src/element.ts',
        react: 'src/react.tsx',
      },
      formats: ['es' as const],
    },
    rollupOptions: {
      external: ['react', 'react/jsx-runtime'],
    },
  },
}

const demo = {
  root: 'demo',
  base: './',
  plugins: [localizedSeo()],
  build: {
    outDir: '../dist-demo',
    emptyOutDir: true,
  },
}

export default defineConfig(({ command, mode }) => ({
  ...(command === 'build' && mode !== 'demo' ? library : demo),
  test: {
    root: '.',
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
}))
