// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import type {ConnectedProps} from 'react-redux';
import {withRouter} from 'react-router-dom';

import type {Channel} from '@workspace/types/channels';

import {fetchIsRestrictedDM} from 'workspace-redux/actions/channels';
import {
    getCurrentChannel,
    getMyChannelMembership,
    isDeactivatedDirectChannel,
} from 'workspace-redux/selectors/entities/channels';
import {getConfig, getLicense} from 'workspace-redux/selectors/entities/general';
import {getRoles} from 'workspace-redux/selectors/entities/roles_helpers';
import {getCurrentRelativeTeamUrl} from 'workspace-redux/selectors/entities/teams';
import {isFirstAdmin} from 'workspace-redux/selectors/entities/users';

import {loadPostAttributeFields} from 'actions/post_attributes';
import {goToLastViewedChannel} from 'actions/views/channel';
import {getChannelViewPluginComponent} from 'selectors/channel_view_plugin';
import {arePluginsLoadedForSession} from 'selectors/plugins';

import {getIsChannelBookmarksEnabled} from 'components/channel_bookmarks/utils';

import {getChannelKind} from 'utils/channel_kind';

import type {GlobalState} from 'types/store';

import ChannelView from './channel_view';

function isMissingChannelRoles(state: GlobalState, channel?: Channel) {
    const channelRoles = channel ? getMyChannelMembership(state, channel.id)?.roles || '' : '';
    return !channelRoles.split(' ').some((v) => Boolean(getRoles(state)[v]));
}

function mapStateToProps(state: GlobalState) {
    const channel = getCurrentChannel(state);

    const config = getConfig(state);

    const enableOnboardingFlow = config.EnableOnboardingFlow === 'true';

    const missingChannelRole = isMissingChannelRoles(state, channel);

    return {
        channelId: channel ? channel.id : '',
        channelName: channel ? channel.name : '',
        deactivatedChannel: channel ? isDeactivatedDirectChannel(state, channel.id) : false,
        enableOnboardingFlow,
        channelIsArchived: channel ? channel.delete_at !== 0 : false,
        isCloud: getLicense(state).Cloud === 'true',
        teamUrl: getCurrentRelativeTeamUrl(state),
        isFirstAdmin: isFirstAdmin(state),
        canRestrictDirectMessage: config.RestrictDirectMessage === 'team' && (channel?.type === 'D' || channel?.type === 'G'),
        restrictDirectMessage: channel ? state.entities.channels.restrictedDMs[channel.id] : false,
        isChannelBookmarksEnabled: getIsChannelBookmarksEnabled(state),
        missingChannelRole,
        channelViewPluginComponent: getChannelViewPluginComponent(state, channel),
        pluginsLoaded: arePluginsLoadedForSession(state),
        channelKind: getChannelKind(state, channel),
    };
}

const mapDispatchToProps = ({
    goToLastViewedChannel,
    fetchIsRestrictedDM,
    loadPostAttributeFields,
});

const connector = connect(mapStateToProps, mapDispatchToProps);

export type PropsFromRedux = ConnectedProps<typeof connector>;

export default withRouter(connector(ChannelView));
