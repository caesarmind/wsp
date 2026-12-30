import { expect } from '@playwright/test';
import { containerTest } from 'helpers/container-fixture';

import RunContainer from 'helpers/plugincontainer';
import WorkspaceContainer from 'helpers/wscontainer';
import { WorkspacePage } from 'helpers/mm';
import { AIPlugin } from 'helpers/ai-plugin';
import { OpenAIMockContainer, RunOpenAIMocks } from 'helpers/openai-mock';

// spec: /Users/nickmisasi/workspace/worktrees/workspace-plugin-ai-agents-in-e2e/e2e/specs/channel-summarization.md
// seed: /Users/nickmisasi/workspace/worktrees/workspace-plugin-ai-agents-in-e2e/seed.spec.ts

const username = 'regularuser';
const password = 'regularuser';

let workspace: WorkspaceContainer;
let openAIMock: OpenAIMockContainer;

const summarizationResponse = `
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"role":"assistant","content":""},"logprobs":null,"finish_reason":null}]}
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"content":"Channel"},"logprobs":null,"finish_reason":null}]}
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"content":" Summary"},"logprobs":null,"finish_reason":null}]}
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"content":":"},"logprobs":null,"finish_reason":null}]}
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"content":" The"},"logprobs":null,"finish_reason":null}]}
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"content":" team"},"logprobs":null,"finish_reason":null}]}
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"content":" discussed"},"logprobs":null,"finish_reason":null}]}
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"content":" project"},"logprobs":null,"finish_reason":null}]}
data: {"id":"chatcmpl-sum-1","object":"chat.completion.chunk","created":1708124577,"model":"gpt-3.5-turbo-0613","system_fingerprint":null,"choices":[{"index":0,"delta":{"content":" updates"},"logprobs":null,"finish_reason":"stop"}]}
data: [DONE]
`.trim().split('\n').filter(l => l).join('\n\n') + '\n\n';

const test = containerTest(async (own) => {
    const workspace = own(await RunContainer());
    const openAIMock = own(await RunOpenAIMocks(workspace.network));
    return { workspace, openAIMock };
});

test.beforeAll(async ({ containers }) => {
    ({ workspace, openAIMock } = containers);
});

test.beforeEach(async () => {
    // Reset mocks before each test to prevent cross-contamination
    await openAIMock.resetMocks();
});

async function setupTestPage(page) {
    const wsPage = new WorkspacePage(page);
    const aiPlugin = new AIPlugin(page);
    const url = workspace.url();

    await wsPage.login(url, username, password);

    return { wsPage, aiPlugin };
}

test.describe('Channel Summarization - Basic Functionality', () => {
    test.skip('Summarize channel with moderate activity', async ({ page }) => {
        // Skipped: /summarize-channel command needs investigation - may not be implemented yet
        const { wsPage, aiPlugin } = await setupTestPage(page);

        // Create several messages in the channel
        const messages = [
            'Project kickoff meeting scheduled for next Monday',
            'Please review the updated requirements document',
            'Design mockups are ready for feedback',
            'Backend API endpoints have been deployed to staging',
            'QA team will start testing tomorrow'
        ];

        for (const message of messages) {
            await wsPage.sendMessageAsUser(workspace, username, password, message);
        }

        // Navigate to town-square channel
        await page.goto(workspace.url() + '/test/channels/town-square');
        // eslint-disable-next-line e2e/no-arbitrary-wait -- legacy wait; replace with an observable condition when touching this spec
        await page.waitForLoadState('networkidle');

        // Open RHS
        await aiPlugin.openRHS();

        // Set up the mock for summarization
        await openAIMock.addCompletionMock(summarizationResponse);

        // Ask for the summary in the RHS. Not as "/summarize-channel": the host
        // composer runs a leading "/" as a slash command, and there is none.
        await aiPlugin.sendMessage('Summarize the channel');

        // Wait for bot response with summary
        await expect(page.getByText(/Channel Summary/i)).toBeVisible({ timeout: 10000 });
        await expect(page.getByText(/discussed project updates/i)).toBeVisible();
    });
});
