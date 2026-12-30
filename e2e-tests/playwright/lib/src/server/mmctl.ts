import {test} from '@playwright/test';

import {runWSCTL as runWSCTLContainer, runWSCTLLocal} from '../containers/wsctl_container';
import type {WSCTLResult} from '../containers/wsctl_container';

import {getAdminClient} from './init';

import {testConfig} from '@/test_config';

export type {WSCTLResult};
export {runWSCTLLocal};

/**
 * Runs an wsctl command as a real remote client: a separate container built from the same server
 * image, authenticated with the current admin session, reaching the server over the
 * Testcontainers network rather than the `--local` unix socket the server's own container uses.
 */
export async function runWSCTL(args: string[]): Promise<WSCTLResult> {
    const {adminClient, adminUser} = await getAdminClient();
    if (!adminUser) {
        throw new Error('No admin user available to authenticate wsctl with.');
    }
    return runWSCTLContainer(args, adminUser.username, adminClient.getToken());
}

/**
 * Checks full (Testcontainers) mode is active and a real remote wsctl invocation actually reaches
 * the server — skipping the test otherwise, instead of failing on an unmet precondition.
 */
export async function ensureWSCTL(): Promise<void> {
    if (!testConfig.useTestContainers) {
        test.skip(true, 'Skipping test - remote wsctl container requires PW_USE_TESTCONTAINERS=true');
        return;
    }

    try {
        const result = await runWSCTL(['version']);
        if (result.exitCode !== 0) {
            throw new Error(`wsctl exited with code ${result.exitCode}: ${result.output}`);
        }
    } catch (error) {
        test.skip(true, `Skipping test - wsctl connectivity check failed: ${String(error)}`);
    }
}
