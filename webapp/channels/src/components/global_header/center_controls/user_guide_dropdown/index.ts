// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import type {ConnectedProps} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import {getConfig} from 'workspace-redux/selectors/entities/general';
import {getReportAProblemLink} from 'workspace-redux/selectors/entities/report_a_problem';
import {isFirstAdmin} from 'workspace-redux/selectors/entities/users';

import {openModal} from 'actions/views/modals';
import {getUserGuideDropdownPluginMenuItems} from 'selectors/plugins';

import {getSiteURL} from 'utils/url';

import type {GlobalState} from 'types/store';

import UserGuideDropdown from './user_guide_dropdown';

function mapStateToProps(state: GlobalState) {
    const {HelpLink, EnableAskCommunityLink, SiteURL} = getConfig(state);

    const reportAProblemLink = getReportAProblemLink(state);
    return {
        siteURL: SiteURL || getSiteURL(),
        helpLink: HelpLink || '',
        reportAProblemLink,
        enableAskCommunityLink: EnableAskCommunityLink || '',
        pluginMenuItems: getUserGuideDropdownPluginMenuItems(state),
        isFirstAdmin: isFirstAdmin(state),
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            openModal,
        }, dispatch),
    };
}

const connector = connect(mapStateToProps, mapDispatchToProps);

export type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(UserGuideDropdown);
