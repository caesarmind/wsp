import fs from 'fs';
import path from 'path';

import { Locator, Page } from '@playwright/test';

import { AIMockContainer, RunAIMockSidecar } from './aimock-container';
import { AIMockFixtureFile } from './aimock-fixtures';
import { AIPlugin } from './ai-plugin';
import { LLMBotPostHelper } from './llmbot-post';
import { WorkspacePage } from './mm';
import WorkspaceContainer from './wscontainer';
import { RunAIMockContainer } from './plugincontainer';

export type AIMockHarness = {
    workspace: WorkspaceContainer;
    aimock: AIMockContainer;
    stop: () => Promise<void>;
};

export function loadAimockFixtureFile(fixtureRelativePath: string): AIMockFixtureFile {
    const fixturePath = path.join(__dirname, '..', 'fixtures', 'aimock', fixtureRelativePath);
    const raw = fs.readFileSync(fixturePath, 'utf-8');
    return JSON.parse(raw) as AIMockFixtureFile;
}

const DEFAULT_AIMOCK_USERNAME = 'regularuser';
const DEFAULT_AIMOCK_PASSWORD = 'regularuser';

export async function setupAimockTestPage(
    page: Page,
    workspaceUrl: string,
    credentials: { username?: string; password?: string } = {},
): Promise<{
    wsPage: WorkspacePage;
    aiPlugin: AIPlugin;
    llmBotHelper: LLMBotPostHelper;
}> {
    const wsPage = new WorkspacePage(page);
    const aiPlugin = new AIPlugin(page);
    const llmBotHelper = new LLMBotPostHelper(page);

    await wsPage.login(
        workspaceUrl,
        credentials.username ?? DEFAULT_AIMOCK_USERNAME,
        credentials.password ?? DEFAULT_AIMOCK_PASSWORD,
    );
    await aiPlugin.resetState();

    return { wsPage, aiPlugin, llmBotHelper };
}

/**
 * setupAimockTestPage plus the prompt: sends `prompt` to the bot in a freshly
 * reset RHS and hands back the panel and the reply post that answers it.
 */
export async function askAimockBot(
    page: Page,
    workspaceUrl: string,
    prompt: string,
): Promise<{
    llmBotHelper: LLMBotPostHelper;
    rhs: Locator;
    botPost: Locator;
}> {
    const { aiPlugin, llmBotHelper } = await setupAimockTestPage(page, workspaceUrl);
    await aiPlugin.sendMessage(prompt);

    const rhs = page.getByTestId('workspace-ai-rhs');
    return { llmBotHelper, rhs, botPost: rhs.locator('[data-testid="llm-bot-post"]').last() };
}

export async function RunAIMockHarness(options: {
    fixtureFile: string;
    bot?: Partial<Record<string, unknown>>;
    service?: Partial<Record<string, unknown>>;
}): Promise<AIMockHarness> {
    const fixtures = loadAimockFixtureFile(options.fixtureFile);
    const workspace = await RunAIMockContainer({
        bot: options.bot,
        service: options.service,
    });
    try {
        const aimock = await RunAIMockSidecar(workspace.network, {
            fixtures,
        });

        return {
            workspace,
            aimock,
            stop: async () => {
                const errors: unknown[] = [];
                for (const stop of [() => aimock.stop(), () => workspace.stop()]) {
                    try {
                        await stop();
                    } catch (error) {
                        errors.push(error);
                    }
                }

                if (errors.length > 0) {
                    throw errors[0];
                }
            },
        };
    } catch (error) {
        await workspace.stop().catch(() => undefined);
        throw error;
    }
}
