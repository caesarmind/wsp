// See LICENSE.txt for license information.

import {expect, test, getRandomId, newTestPassword} from '@workspace/playwright-lib';

/**
 * @objective Verify wsctl — the same binary bundled in the server image — can administer the
 * real test server as a remote client, run from a separate container instance built from that
 * same image rather than the server's own container's `--local` unix socket.
 *
 * @precondition
 * Full (Testcontainers) mode, so a Docker network and the server image are available to build a
 * second, independent wsctl container instance from.
 */
test('creates a user through a remote wsctl container instance', {tag: '@wsctl'}, async ({pw}) => {
    await pw.ensureMmctl();

    const {adminClient} = await pw.getAdminClient();

    const randomId = getRandomId();
    const username = `wsctluser${randomId}`;
    const email = `${username}@mmtest.com`;

    // # Create a user via wsctl running in a separate remote container instance
    const result = await pw.runMmctl([
        'user',
        'create',
        '--username',
        username,
        '--email',
        email,
        '--password',
        newTestPassword(),
    ]);

    // * Verify the wsctl command succeeded
    expect(result.exitCode, result.output).toBe(0);

    // * Verify the user was actually created on the real server
    const createdUser = await adminClient.getUserByUsername(username);
    expect(createdUser.email).toBe(email);
});

/**
 * @objective Verify the remote wsctl container reports the same version as the server, since
 * both come from the same image — a sanity check that the "different container/instance, same
 * image" setup is actually using the image it claims to.
 *
 * @precondition
 * Full (Testcontainers) mode, so a Docker network and the server image are available to build a
 * second, independent wsctl container instance from.
 */
test('reports the same version as the server it is bundled with', {tag: '@wsctl'}, async ({pw}) => {
    await pw.ensureMmctl();

    const {adminClient} = await pw.getAdminClient();
    const serverConfig = await adminClient.getClientConfig();

    // # Query the version reported by the remote wsctl container instance
    const result = await pw.runMmctl(['version', '--json']);
    expect(result.exitCode, result.output).toBe(0);

    // * Verify the remote wsctl reports the same version as the server it's bundled with
    const [wsctlVersionInfo] = JSON.parse(result.output);
    expect(wsctlVersionInfo.Version).toBe(serverConfig.Version);
});
