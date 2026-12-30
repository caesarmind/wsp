// See LICENSE.txt for license information.

type Loader = () => unknown;

// Every module exported from the @workspace/shared package must be added to this map
const sharedDependencies = new Map<string, Loader>([
    ['@workspace/shared/components/button', () => import('@workspace/shared/components/button')],
    ['@workspace/shared/components/emoji', () => import('@workspace/shared/components/emoji')],
    ['@workspace/shared/components/shortcut_key', () => import('@workspace/shared/components/shortcut_key')],
    ['@workspace/shared/components/tooltip', () => import('@workspace/shared/components/tooltip')],
    ['@workspace/shared/utils/i18n', () => import('@workspace/shared/utils/i18n')],
    ['@workspace/shared/utils/user_agent', () => import('@workspace/shared/utils/user_agent')],
]);

export function loadSharedDependency(request: string) {
    const loader = sharedDependencies.get(request);
    if (loader) {
        return loader();
    }

    throw new Error(`A plugin attempted to load ${request} which couldn't be found.`);
}
