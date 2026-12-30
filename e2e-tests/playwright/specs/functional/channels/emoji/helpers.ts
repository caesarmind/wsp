// See LICENSE.txt for license information.

import type {BrowserContext, Page} from '@playwright/test';
import type {Client4} from '@workspace/client';
import type {Team} from '@workspace/types/teams';
import type {UserProfile} from '@workspace/types/users';

import type {ChannelsPage, CustomEmojiPage, PlaywrightExtended} from '@workspace/playwright-lib';

export function emojiName(pw: PlaywrightExtended) {
    return `emoji${pw.random.id()}`;
}

type TownSquareSession = {
    adminClient: Client4;
    user: UserProfile;
    team: Team;
    context: BrowserContext;
    page: Page;
    channelsPage: ChannelsPage;
    customEmojiPage: CustomEmojiPage;
};

export async function openTownSquare(pw: PlaywrightExtended): Promise<TownSquareSession> {
    const setup = await pw.initSetup();
    const session = await pw.testBrowser.login(setup.user);
    await session.channelsPage.goto(setup.team.name, 'town-square');
    await session.channelsPage.toBeVisible();

    return {
        adminClient: setup.adminClient,
        user: setup.user,
        team: setup.team,
        context: session.context,
        page: session.page,
        channelsPage: session.channelsPage,
        customEmojiPage: session.customEmojiPage,
    };
}
