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
    const client = await workspace.getClient(username, password);
    const user = await client.getMe();
    try {
        await client.deletePreferences(user.id, [{
            user_id: user.id,
            category: TOUR_PREFERENCE_CATEGORY,
            name: TOUR_PREFERENCE_NAME
        }]);
    } catch (e) {
        // Preference may not exist
    }
});

test.describe('Agents Tour - Edge Cases', () => {
    test('Browser resize during tour display keeps popover functional', async ({ page }) => {
        const wsPage = new WorkspacePage(page);

        await wsPage.login(workspace.url(), username, password);
        await page.getByTestId('channel_view').waitFor({ state: 'visible', timeout: 30000 });

        const pulsatingDot = page.getByTestId('agents-tour-dot');
        await expect(pulsatingDot).toBeVisible({ timeout: 10000 });
        await pulsatingDot.click();

        // TourPoint tip-origin host is 0×0 — assert on tour content visibility.
        const title = page.getByText('Agents are ready to help');
        await expect(title).toBeVisible({ timeout: 5000 });

        await page.setViewportSize({ width: 800, height: 600 });
        await expect(title).toBeVisible();

        await page.setViewportSize({ width: 1400, height: 900 });
        await expect(title).toBeVisible();

        const closeButton = page.getByTestId('agents-tour-close');
        await expect(closeButton).toBeVisible();
        await closeButton.click();
        await expect(title).not.toBeVisible({ timeout: 5000 });
    });
});
