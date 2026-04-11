import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        react({
            include: /\.(jsx|js)$/,
            babel: {
                plugins: [],
            },
        }),
        tailwindcss(),
    ],
    esbuild: {
        loader: 'jsx',
        include: /\.(jsx|js)$/,
    },
    server: {
        host: 'localhost',
        port: 5175,
        strictPort: false,
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
