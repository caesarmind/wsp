// See LICENSE.txt for license information.

import {connect} from 'react-redux';

import type {Post} from '@workspace/types/posts';

import {getCurrentUserId} from 'workspace-redux/selectors/entities/common';
import {getHasReactions, getPost, makeGetPostAcknowledgementsWithProfiles} from 'workspace-redux/selectors/entities/posts';
import {isChannelWriteDenied} from 'workspace-redux/selectors/entities/roles';

import type {GlobalState} from 'types/store';

import PostAcknowledgements from './post_acknowledgements';

type OwnProps = {
    postId: Post['id'];
};

function makeMapStateToProps() {
    const getPostAcknowledgementsWithProfiles = makeGetPostAcknowledgementsWithProfiles();

    return (state: GlobalState, ownProps: OwnProps) => {
        const currentUserId = getCurrentUserId(state);
        const hasReactions = getHasReactions(state, ownProps.postId);
        const list = getPostAcknowledgementsWithProfiles(state, ownProps.postId);
        const channelId = getPost(state, ownProps.postId)?.channel_id;

        return {
            currentUserId,
            hasReactions,
            list,

            // Acknowledging is shown to every member, so the channel's write rules govern it.
            isWriteDenied: Boolean(channelId) && isChannelWriteDenied(state, channelId),
        };
    };
}

export default connect(makeMapStateToProps)(PostAcknowledgements);
