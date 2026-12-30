// See LICENSE.txt for license information.

import type {GroupSearchParams} from '@workspace/types/groups';

import {searchGroups} from 'workspace-redux/actions/groups';
import Permissions from 'workspace-redux/constants/permissions';
import {searchAssociatedGroupsForReferenceLocal} from 'workspace-redux/selectors/entities/groups';
import {isCustomGroupsEnabled} from 'workspace-redux/selectors/entities/preferences';
import {haveIChannelPermission} from 'workspace-redux/selectors/entities/roles';

import type {ActionFuncAsync} from 'types/store';

export function searchAssociatedGroupsForReference(
    prefix: string,
    teamId: string,
    channelId: string,
    opts: Omit<GroupSearchParams, 'q'> = {},
): ActionFuncAsync {
    return async (dispatch, getState) => {
        const state = getState();
        if (!haveIChannelPermission(state,
            teamId,
            channelId,
            Permissions.USE_GROUP_MENTIONS,
        )) {
            return {data: []};
        }
        if (isCustomGroupsEnabled(state)) {
            const params = {
                q: prefix,
                filter_allow_reference: true,
                page: 0,
                per_page: 60,
                include_member_count: true,
                include_channel_member_count: channelId,
                ...opts,
            };

            await dispatch(searchGroups(params));
        }
        return {data: searchAssociatedGroupsForReferenceLocal(state, prefix, teamId, channelId)};
    };
}
