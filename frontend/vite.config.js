import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: ['src/css/app.css', 'src/js/app.jsx'],
            publicDirectory: '../backend/public',
            buildDirectory: 'build',
            refresh: [
                '../backend/resources/views/**/*.blade.php',
                '../backend/routes/**/*.php',
            ],
        }),
        react(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
