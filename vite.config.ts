/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

export default defineConfig({
    // GitHub Pages serves a project site from /<repo>/. The deploy workflow sets BASE_PATH to match.
    base: process.env.BASE_PATH ?? '/',
    // @charis/* imports resolve through the paths in tsconfig.json
    resolve: { tsconfigPaths: true },
    plugins: [
        tanstackRouter({
            target: 'react',
            autoCodeSplitting: true,
            routesDirectory: './src/app/routes',
            generatedRouteTree: './src/app/routeTree.gen.ts',
        }),
        react(),
        tailwindcss(),
    ],
    server: { port: 4200 },
    preview: { port: 4300 },
    test: {
        environment: 'jsdom',
        include: ['src/**/*.spec.{ts,tsx}'],
    },
})
