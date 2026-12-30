// See LICENSE.txt for license information.

export const aiPluginId = 'workspace-ai';
export const appsPluginId = 'com.workspace.apps';
export const callsPluginId = 'com.workspace.calls';
export const npsPluginId = 'com.workspace.nps';
export const playbooksPluginId = 'playbooks';

// Not prepackaged — installed from this URL by tests that exercise it.
export const demoPluginId = 'com.workspace.demo-plugin';
export const demoPluginVersion = '0.12.1';
export const demoPluginUrl = `https://github.com/workspace/workspace-plugin-demo/releases/download/v${demoPluginVersion}/workspace-plugin-demo-v${demoPluginVersion}.tar.gz`;

// License SKU short names — mirrored from webapp/channels/src/utils/constants.tsx LicenseSkus
export const LicenseSkus = {
    Starter: 'starter',
    Professional: 'professional',
    Enterprise: 'enterprise',
    EnterpriseAdvanced: 'advanced',
    Entry: 'entry',
} as const;

// Remote users hour limit taken from webapp/channels/src/utils/constants.ts
export const REMOTE_USERS_HOUR_LIMIT_END_OF_THE_DAY = 22;
export const REMOTE_USERS_HOUR_LIMIT_BEGINNING_OF_THE_DAY = 6;
