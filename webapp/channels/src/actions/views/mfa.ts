// See LICENSE.txt for license information.

import type {MfaSecret} from '@workspace/types/mfa';

import * as UserActions from 'workspace-redux/actions/users';
import {getCurrentUserId} from 'workspace-redux/selectors/entities/users';

import type {ActionFuncAsync} from 'types/store';

export function activateMfa(code: string): ActionFuncAsync {
    return (dispatch, getState) => {
        const currentUserId = getCurrentUserId(getState());

        return dispatch(UserActions.updateUserMfa(currentUserId, true, code));
    };
}

export function deactivateMfa(): ActionFuncAsync {
    return (dispatch, getState) => {
        const currentUserId = getCurrentUserId(getState());

        return dispatch(UserActions.updateUserMfa(currentUserId, false));
    };
}

export function generateMfaSecret(): ActionFuncAsync<MfaSecret> {
    return (dispatch, getState) => {
        const currentUserId = getCurrentUserId(getState());

        return dispatch(UserActions.generateMfaSecret(currentUserId));
    };
}

