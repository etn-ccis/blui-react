import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteTsconfigPaths from 'vite-tsconfig-paths';
import { fileURLToPath } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
    // depending on your application, base can also be "/"
    base: '/',
    resolve: {
        alias: [
            {
                // The linked chart package otherwise resolves its own older development dependency.
                find: /^@brightlayer-ui\/react-components$/,
                replacement: fileURLToPath(new URL('../../packages/component-library/index.js', import.meta.url)),
            },
        ],
    },
    plugins: [react(), viteTsconfigPaths()],
    server: {
        // this ensures that the browser opens upon server start
        open: true,
        // this sets a default port to 3000
        port: 3000,
    },
    optimizeDeps: {
        exclude: ['@brightlayer-ui/react-themes', '@brightlayer-ui/react-components'],
    },
});
