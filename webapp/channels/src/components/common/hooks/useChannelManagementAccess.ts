// See LICENSE.txt for license information.

import {ACCESS_CONTROL_ACTION_CHANNEL_MANAGEMENT_ACCESS} from '@workspace/types/access_control';

import {useRenderPermission} from './useRenderPermission';

export function useChannelManagementAccess(channelId: string): boolean {
    return useRenderPermission({
        resourceType: 'channel',
        resourceId: channelId,
        action: ACCESS_CONTROL_ACTION_CHANNEL_MANAGEMENT_ACCESS,
    }, true);
}
