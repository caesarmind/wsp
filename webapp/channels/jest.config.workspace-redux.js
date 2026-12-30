// Copyright (c) 2015-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

/** @type {import('jest').Config} */

const baseConfig = require('./jest.config.js');

const config = {
    ...baseConfig,
    displayName: 'workspace-redux',
    testMatch: [
        '<rootDir>/src/packages/workspace-redux/src/**/*.test.{js,jsx,ts,tsx}',
    ],
    collectCoverageFrom: [
        'src/packages/workspace-redux/src/**/*.{js,jsx,ts,tsx}',
    ],
    coveragePathIgnorePatterns: [
        '/node_modules/',
        'src/packages/workspace-redux/src/selectors/create_selector',
    ],
};

module.exports = config;
