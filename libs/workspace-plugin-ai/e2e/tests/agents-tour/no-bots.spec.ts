// spec: specs/agents-tour.md
// seed: tests/seed.spec.ts

import { expect } from '@playwright/test';
import { containerTest } from 'helpers/container-fixture';

import { RunSystemConsoleContainer, adminUsername, adminPassword } from 'helpers/system-console-container';
import WorkspaceContainer from 'helpers/wscontainer';
import { WorkspacePage } from 'helpers/mm';

const test = containerTest(async (own) => {
    const workspace = own(await RunSystemConsoleContainer({
        services: [{
            id: 'mock-service',
            name: 'Mock Service',
            type: 'openaicompatible',
            apiKey: 'mock',
            apiURL: 'http://localhost:8080',
        }],
        bots: [],
    }));
    return { workspace };
});

let workspace: WorkspaceContainer;

test.beforeAll(async ({ containers }) => {
    ({ workspace } = containers);
});

test.describe('Agents Tour - No Bots Configured', () => {
    test('Tour does not appear when no bots are configured', async ({ page }) => {
        const wsPage = new WorkspacePage(page);

        await wsPage.login(workspace.url(), adminUsername, adminPassword);
        await page.getByTestId('channel_view').waitFor({ state: 'visible', timeout: 30000 });

        const pulsatingDot = page.getByTestId('agents-tour-dot');
        await expect(pulsatingDot).not.toBeVisible({ timeout: 5000 });

        await expect(page.getByText('Agents are ready to help')).not.toBeVisible();
    });
});
