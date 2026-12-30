// See LICENSE.txt for license information.

/** @type {import('jest').Config} */

const config = {
    testPathIgnorePatterns: ['/node_modules/'],
    clearMocks: true,
    collectCoverageFrom: [
        'src/**/*.{js,jsx,ts,tsx}',
    ],
    coveragePathIgnorePatterns: [
        '/node_modules/',
        'workspace-redux/src/selectors/create_selector',
    ],
    coverageReporters: ['json', 'lcov', 'text-summary'],
    fakeTimers: {
        // nock intercepts requests with process.nextTick, so faking it would stall every mocked request.
        doNotFake: ['performance', 'nextTick'],
    },
    moduleNameMapper: {
        '^@workspace/(components)$': '<rootDir>/../platform/$1/src',
        '^@workspace/(client)$': '<rootDir>/../platform/$1/src',
        '^@workspace/(types)/(.*)$': '<rootDir>/../platform/$1/src/$2',
        '^@workspace/shared/(.*)$': '<rootDir>/../platform/shared/src/$1',
        '^workspace-redux/test/(.*)$':
            '<rootDir>/src/packages/workspace-redux/test/$1',
        '^workspace-redux/(.*)$': '<rootDir>/src/packages/workspace-redux/src/$1',
        '^pdfjs-dist/.*': '<rootDir>/src/tests/pdfjs_mock.ts',

        // nock needs the Node build of @mswjs/interceptors, which jsdom's browser export condition hides.
        '^@mswjs/interceptors$': require.resolve('@mswjs/interceptors'),
        '^@mswjs/interceptors/ClientRequest$': require.resolve('@mswjs/interceptors/ClientRequest'),
        '^@mswjs/interceptors/fetch$': require.resolve('@mswjs/interceptors/fetch'),
        '^.+\\.(jpg|jpeg|png|apng|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
            '<rootDir>/src/tests/image_url_mock.json',
        '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
        // Stabilize Compass Switch CSS-module hashes across environments.
        'Switch\\.module\\.scss\\.(js|cjs)$': '<rootDir>/src/tests/mocks/compass_switch_styles.js',
        '^.*i18n.*\\.(json)$': '<rootDir>/src/tests/i18n_mock.json',
    },
    moduleDirectories: ['node_modules'],
    modulePaths: ['<rootDir>/src'],
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    transformIgnorePatterns: [
        'node_modules/(?!react-native|react-router|pdfjs-dist|p-queue|p-timeout|@workspace/compass-icons|cidr-regex|ip-regex|serialize-error|non-error|@redux-devtools/extension|memoize-one|@tiptap|marked|lowlight|devlop|fault|hast-util-to-text|@types/hast|unist-util-find-after|nock|@mswjs/interceptors|rettime|@open-draft/until)',
    ],
    transform: {
        '^.+\\.(js|jsx|ts|tsx|mjs)$': 'babel-jest',
    },
    setupFiles: ['jest-canvas-mock'],
    setupFilesAfterEnv: ['<rootDir>/src/tests/setup_jest.ts'],
    testEnvironment: '<rootDir>/src/tests/jsdom_with_fetch_environment.js',
    testTimeout: 60000,
    testEnvironmentOptions: {
        url: 'http://localhost:8065',
    },
    watchPlugins: [
        'jest-watch-typeahead/filename',
        'jest-watch-typeahead/testname',
    ],
};

module.exports = config;
