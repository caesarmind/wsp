import {ClientError} from '@workspace/client';

import WorkspaceContainer from './wscontainer';

// Must match webapp/src/bots.tsx preference contract.
export const SELECTED_AGENT_PREFERENCE_CATEGORY = 'agents';
export const SELECTED_AGENT_PREFERENCE_NAME = 'selected_agent';

function isMissingPreferenceError(err: unknown): boolean {
    return err instanceof ClientError && err.status_code === 404;
}

export async function resetSelectedAgentPreference(
    workspace: WorkspaceContainer,
    username: string,
    password: string,
): Promise<void> {
    const client = await workspace.getClient(username, password);
    const user = await client.getMe();
    try {
        await client.deletePreferences(user.id, [{
            user_id: user.id,
            category: SELECTED_AGENT_PREFERENCE_CATEGORY,
            name: SELECTED_AGENT_PREFERENCE_NAME,
        }]);
    } catch (err) {
        if (isMissingPreferenceError(err)) {
            return;
        }
        throw err;
    }
}
