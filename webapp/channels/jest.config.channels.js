// See LICENSE.txt for license information.

/** @type {import('jest').Config} */

const baseConfig = require('./jest.config.js');

const config = {
    ...baseConfig,
    displayName: 'channels',
    testPathIgnorePatterns: [
        '/node_modules/',
        '<rootDir>/src/packages/workspace-redux/',
    ],
    collectCoverageFrom: [
        'src/**/*.{js,jsx,ts,tsx}',
        '!src/packages/workspace-redux/**',
    ],
    coveragePathIgnorePatterns: [
        '/node_modules/',
        'src/packages/workspace-redux/',
    ],
};

module.exports = config;
