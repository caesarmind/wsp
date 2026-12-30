// See LICENSE.txt for license information.

import {connect} from 'react-redux';

import {Preferences} from 'workspace-redux/constants';
import {getTheme, getBool} from 'workspace-redux/selectors/entities/preferences';
import {getCurrentRelativeTeamUrl} from 'workspace-redux/selectors/entities/teams';

import type {GlobalState} from 'types/store';

import PostMessageView from './post_message_view';

function mapStateToProps(state: GlobalState) {
    return {
        enableFormatting: getBool(state, Preferences.CATEGORY_ADVANCED_SETTINGS, 'formatting', true),
        pluginPostTypes: state.plugins.postTypes,
        theme: getTheme(state),
        currentRelativeTeamUrl: getCurrentRelativeTeamUrl(state),
    };
}

export default connect(mapStateToProps)(PostMessageView);
