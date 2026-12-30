import { expect } from '@playwright/test';
import { containerTest } from 'helpers/container-fixture';
import RunContainer from 'helpers/plugincontainer';
import WorkspaceContainer from 'helpers/wscontainer';
import { WorkspacePage } from 'helpers/mm';
import { AIPlugin } from 'helpers/ai-plugin';
import { OpenAIMockContainer, RunOpenAIMocks, responseTest, responseTestText } from 'helpers/openai-mock';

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

async function setupTestPage(page) {
    const wsPage = new WorkspacePage(page);
    const aiPlugin = new AIPlugin(page);
    const url = workspace.url();

    await wsPage.login(url, username, password);

    return { wsPage, aiPlugin };
}

test.describe('Debug', () => {
    test('Basic response works (from working test)', async ({ page }) => {
        const { aiPlugin } = await setupTestPage(page);
        await aiPlugin.openRHS();

        // Use the exact mock from basic.spec.ts that we know works
        await openAIMock.addCompletionMock(responseTest);
        await aiPlugin.sendMessage('Hello!');
        await aiPlugin.waitForBotResponse(responseTestText);

        // If we get here, basic mocking works
        await expect(page.getByTestId('posttext').getByText(responseTestText)).toBeVisible();
    });
});
