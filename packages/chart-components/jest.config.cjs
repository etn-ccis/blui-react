/** @type {import('jest').Config} */
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'jest-environment-jsdom',
    globals: {
        'ts-jest': {
            tsconfig: 'tsconfig.test.json',
            diagnostics: false,
        },
    },
    moduleNameMapper: {
        // Redirect recharts to a manual mock
        '^recharts$': '<rootDir>/src/__mocks__/recharts.tsx',
        // Redirect react-echarts-library to a manual mock (ECharts cannot paint in jsdom).
        '^react-echarts-library$': '<rootDir>/src/__mocks__/react-echarts-library.tsx',
        // @brightlayer-ui/react-components is an (uninstalled) peer dependency —
        // redirect it to a manual mock so components that import ChannelValue load.
        '^@brightlayer-ui/react-components$': '<rootDir>/src/__mocks__/brightlayer-react-components.tsx',
        // Pin react and react-dom to the root node_modules so every import
        // (including react-dom itself) shares the same module instance and
        // therefore the same ReactCurrentActQueue / ReactCurrentDispatcher.
        '^react$': '<rootDir>/../../node_modules/react',
        '^react/jsx-runtime$': '<rootDir>/../../node_modules/react/jsx-runtime',
        '^react-dom$': '<rootDir>/../../node_modules/react-dom',
        '^react-dom/client$': '<rootDir>/../../node_modules/react-dom/client',
        '^react-dom/test-utils$': '<rootDir>/../../node_modules/react-dom/test-utils',
    },
    setupFiles: ['<rootDir>/jest.setup.ts'],
    testMatch: ['**/__tests__/**/*.test.{ts,tsx}'],
    // Prevent Jest from scanning build output — the dist/ folder contains
    // compiled ESM that Jest cannot parse, including dist/__mocks__/recharts.js.
    modulePathIgnorePatterns: ['<rootDir>/dist/'],
    transform: {
        '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: 'tsconfig.test.json', diagnostics: false }],
    },
};
