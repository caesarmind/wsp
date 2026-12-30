// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import {uploadLicense, removeLicense, getPrevTrialLicense} from 'workspace-redux/actions/admin';
import {getLicenseConfig} from 'workspace-redux/actions/general';
import {getServerLimits} from 'workspace-redux/actions/limits';
import {getFilteredUsersStats} from 'workspace-redux/actions/users';
import {getConfig} from 'workspace-redux/selectors/entities/general';
import {getServerLimits as selectServerLimits} from 'workspace-redux/selectors/entities/limits';
import {getFilteredUsersStats as selectFilteredUserStats} from 'workspace-redux/selectors/entities/users';

import {requestTrialLicense} from 'actions/admin_actions';
import {openModal} from 'actions/views/modals';

import type {GlobalState} from 'types/store';

import LicenseSettings from './license_settings';

function mapStateToProps(state: GlobalState) {
    const config = getConfig(state);

    return {
        totalUsers: selectServerLimits(state)?.activeUserCount ?? selectFilteredUserStats(state)?.total_users_count ?? 0,
        upgradedFromTE: config.UpgradedFromTE === 'true',
        prevTrialLicense: state.entities.admin.prevTrialLicense,
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            getLicenseConfig,
            uploadLicense,
            removeLicense,
            getPrevTrialLicense,
            requestTrialLicense,
            openModal,
            getFilteredUsersStats,
            getServerLimits,
        }, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(LicenseSettings);
