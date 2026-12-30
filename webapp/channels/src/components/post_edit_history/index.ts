// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import type {ConnectedProps} from 'react-redux';

import {getChannel, getCurrentChannel, isMyChannelAutotranslated} from 'workspace-redux/selectors/entities/channels';
import {getPost} from 'workspace-redux/selectors/entities/posts';

import {getSelectedPostId} from 'selectors/rhs';

import type {GlobalState} from 'types/store';

import PostEditHistory from './post_edit_history';

function mapStateToProps(state: GlobalState) {
    const selectedPostId = getSelectedPostId(state) || '';
    const originalPost = getPost(state, selectedPostId);
    const channel = getCurrentChannel(state) ?? getChannel(state, originalPost.channel_id);
    const channelDisplayName = channel?.display_name || '';

    return {
        channelDisplayName,
        originalPost,
        isChannelAutotranslated: isMyChannelAutotranslated(state, originalPost.channel_id),
    };
}

const connector = connect(mapStateToProps);

export type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(PostEditHistory);
