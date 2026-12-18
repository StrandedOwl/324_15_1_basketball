import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Library mode: bundles src/index.js into dist/ as ES module and CommonJS.
// React stays external, so the consuming project's React is used.
export default defineConfig({
    plugins: [react()],
    build: {
        lib: {
            entry: resolve(import.meta.dirname, 'src/index.js'),
            name: 'ScoreRing',
            fileName: 'score-ring',
            formats: ['es', 'cjs'],
        },
        rollupOptions: {
            external: ['react', 'react/jsx-runtime', 'prop-types'],
            output: { exports: 'named' },
        },
    },
})
