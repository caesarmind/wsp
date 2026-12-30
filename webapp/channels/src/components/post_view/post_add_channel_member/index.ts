// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import {addChannelMember} from 'workspace-redux/actions/channels';
import {removePost} from 'workspace-redux/actions/posts';
import {getChannel} from 'workspace-redux/selectors/entities/channels';
import {getPost} from 'workspace-redux/selectors/entities/posts';
import {getCurrentUser} from 'workspace-redux/selectors/entities/users';

import {getChannelKind} from 'utils/channel_kind';
import {isMembershipPolicyEnforced} from 'utils/channel_utils';

import type {GlobalState} from 'types/store';

import PostAddChannelMember from './post_add_channel_member';

type OwnProps = {
    postId: string;
    userIds: string[];
};

function mapStateToProps(state: GlobalState, ownProps: OwnProps) {
    const post = getPost(state, ownProps.postId) || {};
    let channelType = '';
    let isPolicyEnforced = false;
    if (post && post.channel_id) {
        const channel = getChannel(state, post.channel_id);
        if (channel && channel.type) {
            channelType = channel.type;

            // Suppress the "Add to channel" affordance only for channels
            // whose policy controls membership. Permission-only policies
            // (e.g. file upload restrictions) leave membership unchanged
            // and so must keep the affordance available.
            isPolicyEnforced = isMembershipPolicyEnforced(channel);
        }
    }

    return {
        channelType,
        channelKind: getChannelKind(state, post?.channel_id ? {id: post.channel_id} : null),
        currentUser: getCurrentUser(state),
        post,
        isPolicyEnforced,
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            addChannelMember,
            removePost,
        }, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(PostAddChannelMember);
