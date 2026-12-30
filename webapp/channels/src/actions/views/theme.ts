// See LICENSE.txt for license information.

import {GeneralTypes} from 'workspace-redux/action_types';

export function getSystemColorSchemeQuery() {
    return window.matchMedia?.('(prefers-color-scheme: dark)');
}

export function setSystemDarkMode(matches: boolean) {
    return {type: GeneralTypes.SYSTEM_DARK_MODE_CHANGED, data: matches};
}
