// See LICENSE.txt for license information.

import React, {useCallback} from 'react';
import {useIntl} from 'react-intl';
import {useSelector} from 'react-redux';

import {
    TrashCanOutlineIcon,
} from '@workspace/compass-icons/components';
import {Icon} from '@workspace/compass-ui/components/icon';
import {IconButton} from '@workspace/compass-ui/components/icon-button';
import {StatusBadge} from '@workspace/compass-ui/components/status-badge';
import {WithTooltip} from '@workspace/shared/components/tooltip';
import type {Group} from '@workspace/types/groups';
import type {UserProfile} from '@workspace/types/users';

import {getStatusForUserId} from 'workspace-redux/selectors/entities/users';
import type {ActionResult} from 'workspace-redux/types/actions';
import {isSyncableSource} from 'workspace-redux/utils/group_utils';

import Avatar from 'components/widgets/users/avatar';

import {UserStatuses} from 'utils/constants';
import {getStatusBadgeClassName, getStatusBadgeProps} from 'utils/status_badge';
import * as Utils from 'utils/utils';

import type {GlobalState} from 'types/store';

export type Props = {
    groupId: string;
    user: UserProfile;
    group: Group;
    decrementMemberCount: () => void;
    permissionToLeaveGroup: boolean;
    actions: {
        removeUsersFromGroup: (groupId: string, userIds: string[]) => Promise<ActionResult>;
    };
};

const ViewUserGroupListItem = (props: Props) => {
    const {formatMessage} = useIntl();
    const {
        user,
        group,
        groupId,
    } = props;

    const removeUserFromGroup = useCallback(async () => {
        const {actions, decrementMemberCount} = props;

        await actions.removeUsersFromGroup(groupId, [user.id]).then((data) => {
            if (!data.error) {
                decrementMemberCount();
            }
        });
    }, [user.id, groupId, props.decrementMemberCount, props.actions.removeUsersFromGroup]);

    const status = useSelector((state: GlobalState) => getStatusForUserId(state, user?.id) || UserStatuses.OFFLINE);
    const statusBadgeProps = getStatusBadgeProps(status, formatMessage, 'sm');

    return (
        <div
            key={user.id}
            className='group-member-row'
        >
            <span className='status-wrapper'>
                <Avatar
                    username={user.username}
                    size={'sm'}
                    url={Utils.imageURLForUser(user?.id ?? '')}
                    className={'avatar-post-preview'}
                />
                {statusBadgeProps && (
                    <StatusBadge
                        className={getStatusBadgeClassName('sm')}
                        {...statusBadgeProps}
                    />
                )}
            </span>
            <div className='group-member-name'>
                {Utils.getFullName(user)}
            </div>
            <div className='group-member-username'>
                {`@${user.username}`}
            </div>
            {
                (!isSyncableSource(group.source.toLowerCase()) && props.permissionToLeaveGroup) &&
                <WithTooltip title={formatMessage({id: 'view_user_group_list_item.removeUserFromGroup', defaultMessage: 'Remove {user} from group'}, {user: Utils.getFullName(user)})}>
                    <IconButton
                        size='small'
                        destructive={true}
                        className='remove-group-member'
                        icon={<Icon glyph={<TrashCanOutlineIcon/>}/>}
                        aria-label={formatMessage({
                            id: 'view_user_group_list_item.removeUserFromGroup',
                            defaultMessage: 'Remove {user} from group',
                        }, {user: Utils.getFullName(user)})}
                        onClick={removeUserFromGroup}
                    />
                </WithTooltip>
            }
        </div>
    );
};

export default React.memo(ViewUserGroupListItem);
