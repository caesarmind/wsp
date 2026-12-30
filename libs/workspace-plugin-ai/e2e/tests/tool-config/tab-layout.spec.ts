import { expect } from '@playwright/test';
import { containerTest } from 'helpers/container-fixture';
import WorkspaceContainer from 'helpers/wscontainer';
import { WorkspacePage } from 'helpers/mm';
import { OpenAIMockContainer, RunOpenAIMocks } from 'helpers/openai-mock';
import { RunToolConfigContainer } from 'helpers/tool-config-container';
import { ToolConfigUIHelper } from 'helpers/tool-config';
import { adminUsername, adminPassword } from 'helpers/system-console-container';

/**
 * Test Suite: Tab Layout Verification (4.7)
 *
 * Verifies that the system console plugin page shows exactly 2 tabs:
 * "Configuration" and "Tools". No "Approved Servers" tab should exist.
 */

const test = containerTest(async (own) => {
    const workspace = own(await RunToolConfigContainer());
    const openAIMock = own(await RunOpenAIMocks(workspace.network));
    return { workspace, openAIMock };
});

let workspace: WorkspaceContainer;
let openAIMock: OpenAIMockContainer;

test.describe('Tab Layout', () => {
    test.beforeAll(async ({ containers }) => {
        ({ workspace, openAIMock } = containers);
    });

    test('should show exactly 2 tabs: Configuration and Tools', async ({ page }) => {
        test.setTimeout(60000);

        const wsPage = new WorkspacePage(page);
        const toolConfig = new ToolConfigUIHelper(page);

        await wsPage.login(workspace.url(), adminUsername, adminPassword);
        await toolConfig.navigateToPluginConfig(workspace.url());

        // Get all tab buttons
        const tabs = toolConfig.getTabButtons();

        // Verify exactly 2 tabs exist
        await expect(tabs).toHaveCount(2);

        // Verify tab names
        await expect(toolConfig.getTab('Configuration')).toBeVisible();
        await expect(toolConfig.getTab('Tools')).toBeVisible();

        // Verify NO "Approved Servers" tab exists
        const approvedServersTab = page.getByRole('button', { name: 'Approved Servers', exact: true });
        await expect(approvedServersTab).not.toBeVisible();
    });

    test('should switch between tabs', async ({ page }) => {
        test.setTimeout(60000);

        const wsPage = new WorkspacePage(page);
        const toolConfig = new ToolConfigUIHelper(page);

        await wsPage.login(workspace.url(), adminUsername, adminPassword);
        await toolConfig.navigateToPluginConfig(workspace.url());

        // Verify Configuration tab content is visible by default
        await expect(page.getByText('Enable Workspace MCP Server (HTTP)')).toBeVisible();

        // Click Tools tab
        await toolConfig.getTab('Tools').click();
        await expect(page.getByText('MCP Tools Configuration')).toBeVisible();

        // Click back to Configuration tab
        await toolConfig.getTab('Configuration').click();
        await expect(page.getByText('Enable Workspace MCP Server (HTTP)')).toBeVisible();
    });
});
