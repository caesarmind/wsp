import { expect } from '@playwright/test';
import { containerTest } from 'helpers/container-fixture';

import RunContainer from 'helpers/plugincontainer';
import WorkspaceContainer from 'helpers/wscontainer';
import { WorkspacePage } from 'helpers/mm';
import { AIPlugin } from 'helpers/ai-plugin';
import { OpenAIMockContainer, RunOpenAIMocks, responseTest, responseTestText } from 'helpers/openai-mock';

// Test configuration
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

// Common test setup
async function setupTestPage(page) {
  const wsPage = new WorkspacePage(page);
  const aiPlugin = new AIPlugin(page);
  const url = workspace.url();

  await wsPage.login(url, username, password);

  return { wsPage, aiPlugin };
}

test.describe('New Messages Line RHS Functionality', () => {
  test('new messages line opens RHS when summarize is clicked', async ({ page }) => {
    const { wsPage, aiPlugin } = await setupTestPage(page);

    // First, user1 (regularuser) sends a message to establish baseline
    await wsPage.sendChannelMessage('Initial message for testing');

    // Second user posts a message
    const secondUserMessage = 'This is a new message from second user';
    const secondPost = await wsPage.sendMessageAsUser(workspace, 'seconduser', 'seconduser', secondUserMessage);

    // Mark the second user's message as unread to trigger new messages line
    await wsPage.markMessageAsUnread(secondPost.id);

    // Set up the mock for the OpenAI completion request
    await openAIMock.addCompletionMock(responseTest);

    // Click the Ask AI button to open the dropdown
    await aiPlugin.clickNewMessagesButton();

    // Click on "Summarize new messages" option
    await aiPlugin.clickSummarizeNewMessages();

    // Verify that the RHS opens and displays the AI response
    await aiPlugin.expectRHSOpenWithPost();

    // Wait for and verify the bot response appears in the RHS
    await aiPlugin.waitForBotResponse(responseTestText);
  });
});
