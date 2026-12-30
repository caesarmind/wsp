// spec: specs/agents-tour.md
// seed: tests/seed.spec.ts

import { expect } from '@playwright/test';
import { containerTest } from 'helpers/container-fixture';

import RunContainer from 'helpers/plugincontainer';
import WorkspaceContainer from 'helpers/wscontainer';
import { WorkspacePage } from 'helpers/mm';
import { OpenAIMockContainer, RunOpenAIMocks } from 'helpers/openai-mock';

const username = 'regularuser';
const password = 'regularuser';

const TOUR_PREFERENCE_CATEGORY = 'workspace-ai-tutorial';
const TOUR_PREFERENCE_NAME = 'agents_tour_v1';
const TOUR_FINISHED_VALUE = '999';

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

test.describe('Agents Tour - Display Conditions', () => {
    test('Tour does not appear when preference already set to FINISHED (999)', async ({ page }) => {
        const client = await workspace.getClient(username, password);
        const user = await client.getMe();
        await client.savePreferences(user.id, [{
            user_id: user.id,
            category: TOUR_PREFERENCE_CATEGORY,
            name: TOUR_PREFERENCE_NAME,
            value: TOUR_FINISHED_VALUE
        }]);

        const wsPage = new WorkspacePage(page);
        await wsPage.login(workspace.url(), username, password);
        await page.getByTestId('channel_view').waitFor({ state: 'visible', timeout: 30000 });

        const pulsatingDot = page.getByTestId('agents-tour-dot');
        await expect(pulsatingDot).not.toBeVisible({ timeout: 5000 });

        await expect(page.getByText('Agents are ready to help')).not.toBeVisible();

        const appBarIcon = page.locator('#app-bar-icon-workspace-ai');
        await expect(appBarIcon).toBeVisible();
    });
});
