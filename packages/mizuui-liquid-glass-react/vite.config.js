import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    build: {
        lib: {
            entry: fileURLToPath(
                new URL('./src/index.ts', import.meta.url)
            ),
            name: 'MizuUILiquidGlassReact',
            fileName: (format) => `mizuui-liquid-glass-react.${format}.js`,
            formats: ['es', 'umd'],
        },
        rollupOptions: {
            external: [
                'react',
                'react-dom',
                '@mizuui/liquid-glass-core'
            ],
            output: {
                exports: 'named',
                globals: {
                    react: 'React',
                    'react-dom': 'ReactDOM',
                    '@mizuui/liquid-glass-core': 'LiquidGlassCore',
                },
            },
        },
    },
});