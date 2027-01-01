import process from 'node:process';
import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = import.meta.dirname;

// https://vite.dev/config/
// The server serves status.html at /incidents; without this the dev server showed the 404 page there.
const statusPages = {
    name: 'status-pages',
    configureServer(server) {
        server.middlewares.use((req, _res, next) => {
            if (/^\/incidents\/?(\?|$)/.test(req.url)) req.url = '/status.html';
            next();
        });
    },
};

export default defineConfig({
    plugins: [react(), statusPages],
    css: {
        devSourcemap: false,
    },
    build: {
        target: 'es2020',
        // es2020 alone makes the CSS minifier add :-webkit-any() copies of :is() rules. Those copies weigh
        // more than the original, so they beat rules that win in dev. These browsers all know :is().
        cssTarget: ['chrome88', 'edge88', 'firefox78', 'safari14'],
        sourcemap: false,
        // Vite inlines assets under 4 kB as data: URIs, which the CSP (font-src 'self')
        // blocks, so the small font subsets threw console errors. Emit them as files.
        assetsInlineLimit: 0,
        rollupOptions: {
            // Two independent HTML entries: the main SPA, and a standalone bundle
            // for the `status.` subdomain (see server.js) so visiting the status
            // page doesn't download the whole app's JS just to render one page.
            input: {
                main: path.resolve(__dirname, 'index.html'),
                status: path.resolve(__dirname, 'status.html'),
            },
        },
    },
    server: {
        // DEV_API_TARGET=https://www.woofi-developments.at runs the dev client against the live API, so career entries, projects and
        // activity are the real ones instead of an empty local database. Left unset it talks to the local server.
        proxy: {
            '/api': {
                target: process.env.DEV_API_TARGET || 'http://localhost:8080/',
                changeOrigin: true,
            },
            '/auth': {
                target: process.env.DEV_API_TARGET || 'http://localhost:8080/',
                changeOrigin: true,
            },
        },
    },
});
