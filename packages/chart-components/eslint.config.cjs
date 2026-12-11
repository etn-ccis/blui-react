const bluiTsxConfig = require("@brightlayer-ui/eslint-config/tsx");

module.exports = [
    ...bluiTsxConfig,
    {
        files: ["src/**/*.{ts,tsx}"],
        linterOptions: {
            noInlineConfig: true,
        },
        languageOptions: {
            parserOptions: {
                project: "./tsconfig.json",
                tsconfigRootDir: __dirname,
            },
        },
        rules: {
            "no-undef": "off",
            "@typescript-eslint/no-empty-function": "off",
            "@typescript-eslint/no-unused-vars": [
                "error",
                { ignoreRestSiblings: true },
            ],
            "@typescript-eslint/prefer-nullish-coalescing": "off",
            "@typescript-eslint/prefer-optional-chain": "off",
            "@typescript-eslint/prefer-for-of": "off",
            "no-empty-function": "off",
            "@typescript-eslint/naming-convention": [
                "error",
                {
                    selector: [
                        "classProperty",
                        "objectLiteralProperty",
                        "typeProperty",
                        "classMethod",
                        "objectLiteralMethod",
                        "typeMethod",
                        "accessor",
                        "enumMember",
                    ],
                    format: null,
                    modifiers: ["requiresQuotes"],
                },
            ],
        },
    },
    {
        // SankeyDiagram files use console.warn intentionally for developer-facing diagnostics
        // (cyclic data, unknown node IDs, clamped props). Allow warn in this folder only.
        files: ["src/core/SankeyDiagram/**"],
        rules: {
            "no-console": ["error", { allow: ["warn", "error"] }],
            "@typescript-eslint/no-explicit-any": "off",
        },
    },
    {
        // Non-null assertions on closest()/querySelector() are required to satisfy the
        // build tsconfig but the test tsconfig resolves them as non-null, triggering
        // no-unnecessary-type-assertion. Suppress for the SankeyDiagram test file only.
        files: ["src/__tests__/SankeyDiagram.test.tsx"],
        rules: {
            "@typescript-eslint/no-unnecessary-type-assertion": "off",
        },
    },
];
