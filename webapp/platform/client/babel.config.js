// See LICENSE.txt for license information.

module.exports = {
    presets: [
        ['@babel/preset-env', {targets: {node: 'current'}}],
        '@babel/preset-typescript',
    ],
    env: {
        test: {
            // Lets Jest run ESM dependencies, such as nock's @mswjs/interceptors, that read import.meta.url.
            plugins: ['babel-plugin-transform-import-meta'],
        },
    },
};
