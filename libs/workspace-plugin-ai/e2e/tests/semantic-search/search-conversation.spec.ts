import { expect, Page } from '@playwright/test';
import { containerTest } from 'helpers/container-fixture';

import RunContainer from 'helpers/plugincontainer';
import WorkspaceContainer from 'helpers/wscontainer';
import { WorkspacePage } from 'helpers/mm';
import { AIPlugin } from 'helpers/ai-plugin';
import {
    OpenAIMockContainer,
    RunOpenAIMocks,
    buildChatCompletionMockRule,
    buildTextResponse,
    titleGenerationMockRule,
    turnMocksWithTitleSiphon,
} from 'helpers/openai-mock';

const username = 'regularuser';
const password = 'regularuser';

const test = containerTest(async (own) => {
    const workspace = own(await RunContainer());
    const openAIMock = own(await RunOpenAIMocks(workspace.network));
    return { workspace, openAIMock };
});

let workspace: WorkspaceContainer;
let openAIMock: OpenAIMockContainer;

test.beforeAll(async ({ containers }) => {
    ({ workspace, openAIMock } = containers);
});

test.beforeEach(async () => {
    await openAIMock.resetMocks();
});

async function setupTestPage(page: Page) {
    const wsPage = new WorkspacePage(page);
    const aiPlugin = new AIPlugin(page);
    await wsPage.login(workspace.url(), username, password);

    // Wait for the plugin to finish initializing before using its entry points.
    await aiPlugin.openRHS();
    await expect(aiPlugin.rhsPostTextarea).toBeEnabled({ timeout: 30000 });
    await aiPlugin.closeRHS();

    return { wsPage, aiPlugin };
}

async function getTownSquareChannelID(): Promise<string> {
    const client = await workspace.getClient(username, password);
    const teams = await client.getMyTeams();
    const channels = await client.getMyChannels(teams[0].id);
    const townSquare = channels.find((channel) => channel.name === 'town-square');
    if (!townSquare) {
        throw new Error('town-square channel not found');
    }
    return townSquare.id;
}

test.describe('Search bar conversation', () => {
    test('answers a search bar query in a thread in the agent DM', async ({ page }) => {
        const { aiPlugin } = await setupTestPage(page);

        const query = 'what is the status of the budget review?';
        const answer = 'The budget review is scheduled for next week.';
        await openAIMock.addMocks(turnMocksWithTitleSiphon(buildTextResponse(answer)));

        await aiPlugin.triggerEmbeddingSearch(query);
        await aiPlugin.waitForBotResponse(answer);

        await aiPlugin.expectUserPostText(query);
    });

    test('/ask-channel points the agent at the current channel', async ({ page }) => {
        const { wsPage, aiPlugin } = await setupTestPage(page);
        const townSquareID = await getTownSquareChannelID();

        // Served only when the system prompt names the channel to start in.
        const answer = 'Town Square only answer.';
        await openAIMock.addMocks([
            buildChatCompletionMockRule(buildTextResponse(answer), { bodyContains: `channel ID ${townSquareID}` }),
            titleGenerationMockRule(),
        ]);

        await wsPage.sendChannelMessage('/ask-channel what did we decide?');
        await aiPlugin.waitForBotResponse(answer);
    });
});
