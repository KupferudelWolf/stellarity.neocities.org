import { defineConfig } from 'vite';

export default defineConfig( {
    build: {
        outDir: 'build',
        emptyOutDir: true,
    },
    esbuild: {
        jsx: 'automatic',
        jsxImportSource: 'jsx-dom',
    },
    publicDir: 'public',
} );
