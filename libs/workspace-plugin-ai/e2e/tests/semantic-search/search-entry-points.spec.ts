import { expect, Page } from '@playwright/test';
import { containerTest } from 'helpers/container-fixture';

import { RunAIMockContainer } from 'helpers/plugincontainer';
import WorkspaceContainer from 'helpers/wscontainer';
import { WorkspacePage } from 'helpers/mm';
import { AIPlugin } from 'helpers/ai-plugin';
import { workspaceAIPluginRoutes } from 'helpers/plugin-http';

const username = 'regularuser';
const password = 'regularuser';

const test = containerTest(async (own) => {
    const workspace = own(await RunAIMockContainer());
    return { workspace };
});

let workspace: WorkspaceContainer;

// RunAIMockContainer configures no embedding search, so semantic search is
// unavailable while the license still allows Agents search.
test.beforeAll(async ({ containers }) => {
    ({ workspace } = containers);
});

async function setupTestPage(page: Page) {
    const wsPage = new WorkspacePage(page);
    const aiPlugin = new AIPlugin(page);
    await wsPage.login(workspace.url(), username, password);
    return { wsPage, aiPlugin };
}

test.describe('Search Entry Points', () => {
    test('Agents search option is visible without embedding search', async ({ page }) => {
        const userClient = await workspace.getClient(username, password);
        const aiBots = await workspaceAIPluginRoutes(workspace.url()).getJson('ai_bots', userClient.getToken()) as { searchEnabled: boolean };
        expect(aiBots.searchEnabled).toBe(false);

        const { aiPlugin } = await setupTestPage(page);

        // Wait for plugin to be fully initialized
        await aiPlugin.openRHS();
        await expect(aiPlugin.rhsPostTextarea).toBeEnabled({ timeout: 30000 });
        await aiPlugin.closeRHS();

        await aiPlugin.expectAgentsSearchVisible();
    });
});
