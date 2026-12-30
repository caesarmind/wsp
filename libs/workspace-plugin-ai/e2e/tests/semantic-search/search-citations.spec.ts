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
    buildToolCallResponse,
    titleGenerationMockRule,
} from 'helpers/openai-mock';

const username = 'regularuser';
const password = 'regularuser';

// Alphabetic so keyword search treats it as a single searchable term.
function uniqueTerm(): string {
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    let suffix = '';
    for (let i = 0; i < 8; i++) {
        suffix += letters[Math.floor(Math.random() * letters.length)];
    }
    return `zephyr${suffix}`;
}

async function setupTestPage(page: Page, workspace: WorkspaceContainer) {
    const wsPage = new WorkspacePage(page);
    const aiPlugin = new AIPlugin(page);
    await wsPage.login(workspace.url(), username, password);
    return { wsPage, aiPlugin };
}

const test = containerTest(async (own) => {
    const workspace = own(await RunContainer());
    const openAIMock = own(await RunOpenAIMocks(workspace.network));
    return { workspace, openAIMock };
});

test.describe('Search bar tool calling and citations', () => {
    let workspace: WorkspaceContainer;
    let openAIMock: OpenAIMockContainer;

    test.beforeAll(async ({ containers }) => {
        ({ workspace, openAIMock } = containers);
    });

    test.beforeEach(async () => {
        await openAIMock.resetMocks();
    });

    test('searches with search_posts and cites the posts it found', async ({ page }) => {
        test.setTimeout(120000);
        const { wsPage, aiPlugin } = await setupTestPage(page, workspace);

        const term = uniqueTerm();
        const budgetPost = await wsPage.sendMessageAsUser(workspace, username, password, `The ${term} budget has been approved by leadership`);
        const launchPost = await wsPage.sendMessageAsUser(workspace, username, password, `The ${term} launch moves to Friday`);

        const siteURL = workspace.url();
        const answerText = `The ${term} budget was approved`;
        const answer = `${answerText} [permalink](${siteURL}/test/pl/${budgetPost.id}?view=citation) and the launch moves to Friday [permalink](${siteURL}/test/pl/${launchPost.id}?view=citation)`;

        // The answer is only served once the request carries the real
        // search_posts output, so the test fails if the tool did not run.
        await openAIMock.addMocks([
            buildChatCompletionMockRule(buildToolCallResponse('call_search_e2e', 'search_posts', JSON.stringify({ query: term }))),
            buildChatCompletionMockRule(buildTextResponse(answer), { bodyContains: `${term} launch moves to Friday` }),
            titleGenerationMockRule(),
        ]);

        await aiPlugin.openRHS();
        await expect(aiPlugin.rhsPostTextarea).toBeEnabled({ timeout: 30000 });
        await aiPlugin.closeRHS();

        await aiPlugin.triggerEmbeddingSearch(`what happened with the ${term} project?`);
        await aiPlugin.waitForBotResponse(answerText);

        const rhsBotPost = page.getByTestId('workspace-ai-rhs').locator('[data-testid="llm-bot-post"]').filter({
            hasText: answerText,
        }).last();
        await expect(rhsBotPost).toBeVisible({ timeout: 30000 });
        await expect(rhsBotPost.getByTestId('llm-bot-tool-activity-header')).toContainText('Used 1 tool');

        const citationLinks = rhsBotPost.getByTestId('posttext').locator('a[href*="view=citation"]');
        await expect(citationLinks).toHaveCount(2, { timeout: 30000 });
        expect(await citationLinks.nth(0).getAttribute('href')).toContain(`/test/pl/${budgetPost.id}`);
        expect(await citationLinks.nth(1).getAttribute('href')).toContain(`/test/pl/${launchPost.id}`);
    });
});
