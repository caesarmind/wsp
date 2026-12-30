// See LICENSE.txt for license information.

import type {ConnectedProps} from 'react-redux';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import type {Channel} from '@workspace/types/channels';
import type {UserProfile as UserProfileType} from '@workspace/types/users';

import {fetchRemoteClusterInfo} from 'workspace-redux/actions/shared_channels';
import {createSelector} from 'workspace-redux/selectors/create_selector';
import {getTheme} from 'workspace-redux/selectors/entities/preferences';
import {getRemoteDisplayName} from 'workspace-redux/selectors/entities/shared_channels';
import {getUser, makeGetDisplayName} from 'workspace-redux/selectors/entities/users';

import type {TagSize} from 'components/widgets/tag/tag';

import type {GlobalState} from 'types/store';

import UserProfile from './user_profile';

export type OwnProps = {
    userId: UserProfileType['id'];
    overwriteName?: string;
    overwriteIcon?: string;
    disablePopover?: boolean;
    displayUsername?: boolean;
    colorize?: boolean;
    hideStatus?: boolean;
    hideGuestTag?: boolean;
    fromWebhook?: boolean;
    channelId?: Channel['id'];
    tagSize?: TagSize;
};

const emptyRemoteNames: string[] = [];

export function makeMapStateToProps() {
    const getDisplayName = makeGetDisplayName();
    const getRemoteNames = createSelector(
        'getRemoteNames',
        (state: GlobalState, remoteId: string) => getRemoteDisplayName(state, remoteId),
        (remoteDisplayName) => (remoteDisplayName ? [remoteDisplayName] : emptyRemoteNames),
    );

    return (state: GlobalState, ownProps: OwnProps) => {
        const user = getUser(state, ownProps.userId);
        const theme = getTheme(state);
        const remoteNames = user?.remote_id ? getRemoteNames(state, user.remote_id) : emptyRemoteNames;

        return {
            displayName: getDisplayName(state, ownProps.userId, true),
            user,
            theme,
            isShared: Boolean(user && user.remote_id),
            remoteNames,
        };
    };
}

const mapDispatchToProps = (dispatch: Dispatch) => ({
    actions: bindActionCreators({
        fetchRemoteClusterInfo,
    }, dispatch),
});

const connector = connect(makeMapStateToProps, mapDispatchToProps);

export type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(UserProfile);
