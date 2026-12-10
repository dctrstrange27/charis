import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import prettier from 'eslint-config-prettier'

/**
 * Imports flow one way, like ecoop-admin's layers:
 * app -> features -> shared/ui -> shared/utils -> content
 */
const LAYERS = ['app', 'features', 'shared/ui', 'shared/utils', 'content']
const ALLOWED = {
    app: ['features', 'shared/ui', 'shared/utils', 'content'],
    features: ['shared/ui', 'shared/utils', 'content'],
    'shared/ui': ['shared/utils'],
    'shared/utils': [],
    content: [],
}
const boundaries = LAYERS.map((layer) => ({
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: {
        'no-restricted-imports': [
            'error',
            {
                patterns: LAYERS.filter(
                    (other) =>
                        other !== layer && !ALLOWED[layer].includes(other),
                ).map((other) => ({
                    group: [
                        `@charis/${other}`,
                        `@charis/${other}/*`,
                        `**/${other}/**`,
                    ],
                    message: `src/${layer} can't import from src/${other}. Imports flow app -> features -> shared/ui -> shared/utils -> content.`,
                })),
            },
        ],
    },
}))

export default tseslint.config(
    {
        ignores: [
            'dist',
            'node_modules',
            'prototype',
            'src/app/routeTree.gen.ts',
        ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ['**/*.{ts,tsx}'],
        plugins: { 'react-hooks': reactHooks },
        rules: {
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
        },
    },
    ...boundaries,
    prettier,
)
