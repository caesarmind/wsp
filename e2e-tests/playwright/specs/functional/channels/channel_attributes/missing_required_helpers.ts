// See LICENSE.txt for license information.

import type {Client4} from '@workspace/client';
import type {Channel} from '@workspace/types/channels';
import type {PropertyField} from '@workspace/types/properties';
import type {Team} from '@workspace/types/teams';
import type {UserProfile} from '@workspace/types/users';

import {expect} from '@workspace/playwright-lib';
import type {PlaywrightExtended} from '@workspace/playwright-lib';

import {DISPLAY_LABEL_HEADER, attributeName, createAttribute} from './helpers';

export const MISSING_VALUE_OPTIONS = ['AURORA', 'ZEPHYR'];

export type MissingRequiredState = {
    field: PropertyField;
    creator: UserProfile & {password: string};
    member: UserProfile & {password: string};
    team: Team;
    townSquare: Channel;
    offTopic: Channel;
};

/**
 * A required, admin-level select shown in the channel header, then a regular user
 * who creates a team afterwards. Town Square and Off-Topic are created by a
 * machine path with no value, and the creator is their channel admin. A second
 * user joins the team as a plain member.
 *
 * The attribute is created with its backfill first, so the only channels that
 * lack a value are the ones the new team brings.
 */
export async function setUpTeamMissingRequiredValue(
    pw: PlaywrightExtended,
    adminClient: Client4,
    suffix: string,
    created: PropertyField[],
): Promise<MissingRequiredState> {
    const field = await createAttribute(adminClient, attributeName('missing', suffix), {
        type: 'select',
        options: MISSING_VALUE_OPTIONS,
        required: true,
        permissionValues: 'admin',
        actions: [DISPLAY_LABEL_HEADER],
    });
    created.push(field);

    const creator = await pw.createNewUserProfile(adminClient, {prefix: `creator-${suffix}`});
    const member = await pw.createNewUserProfile(adminClient, {prefix: `member-${suffix}`});

    const {client: creatorClient} = await pw.makeClient(creator);
    const team = await creatorClient.createTeam(await pw.random.team());
    await adminClient.addToTeam(team.id, member.id);

    const townSquare = await adminClient.getChannelByName(team.id, 'town-square');
    const offTopic = await adminClient.getChannelByName(team.id, 'off-topic');

    return {field, creator, member, team, townSquare, offTopic};
}

// Backfilling a required field walks every channel on the server, which on a
// shared dev database outlasts the default test timeout.
export const REQUIRED_FIELD_TEST_TIMEOUT = 240_000;

export const MISSING_REQUIRED_ERROR_ID = 'api.channel.create_channel.missing_required_attributes.app_error';

/**
 * Asserts the server refuses a channel change that lacks a required attribute
 * value, with the 400 the conversion and restore endpoints share.
 */
export async function expectMissingRequiredRefusal(call: () => Promise<unknown>) {
    let error: {status_code?: number; server_error_id?: string} | undefined;
    try {
        await call();
    } catch (err) {
        error = err as typeof error;
    }

    expect(error, 'expected the server to refuse the change without the required value').toBeDefined();
    expect(error?.status_code).toBe(400);
    expect(error?.server_error_id).toBe(MISSING_REQUIRED_ERROR_ID);
}
