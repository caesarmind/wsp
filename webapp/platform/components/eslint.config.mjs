// See LICENSE.txt for license information.

import eslintPlugin from '@workspace/eslint-plugin';

export default [
    ...eslintPlugin.configs.base,
    {
        files: ['**/*.{test,spec}.{js,jsx,ts,tsx}'],
        rules: {
            'no-restricted-properties': ['error', ...['toMatchSnapshot', 'toMatchInlineSnapshot', 'toThrowErrorMatchingSnapshot', 'toThrowErrorMatchingInlineSnapshot'].map((property) => ({
                property,
                message: "Don't use snapshot tests. Assert explicitly on what should be rendered instead.",
            }))],
        },
    },
];
