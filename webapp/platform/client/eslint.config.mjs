// See LICENSE.txt for license information.

import eslintPlugin from '@workspace/eslint-plugin';

export default [
    ...eslintPlugin.configs.base,
    {
        files: ['**/*.js', '**/*.mjs', '**/*.ts'],
        rules: {
            'no-restricted-globals': [
                'error',
                'window',
            ],
        },
    },
    {
        files: ['**/*.test.js', '**/*.test.ts'],
        rules: {
            'no-restricted-globals': 'off',
        },
    },
];
