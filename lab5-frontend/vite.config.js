import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    root: './',
    build: {
        outDir: '../lab5-backend/public',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                yamato: resolve(__dirname, 'yamato.html'),
                midway: resolve(__dirname, 'midway.html'),
                express: resolve(__dirname, 'express.html'),
            },
        },
    },
    server: {
        port: 5500,
    },
});