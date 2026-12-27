import { defineConfig } from 'vite';

export default defineConfig( {
    base: '/',
    resolve: {
        tsconfigPaths: true,
    },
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
