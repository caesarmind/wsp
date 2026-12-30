// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import {patchConfig} from 'workspace-redux/actions/admin';
import {getHealthFindings, muteHealthFinding, unmuteHealthFinding} from 'workspace-redux/actions/health';
import {createJob, getJobsByType} from 'workspace-redux/actions/jobs';
import {Permissions} from 'workspace-redux/constants';
import {getConfig as getAdminConfig, getEnvironmentConfig} from 'workspace-redux/selectors/entities/admin';
import {getFindings, getLastEvaluatedAt, getMutedFindings} from 'workspace-redux/selectors/entities/health';
import {haveISystemPermission} from 'workspace-redux/selectors/entities/roles';

import type {GlobalState} from 'types/store';

import HealthDashboard from './health_dashboard';

function mapStateToProps(state: GlobalState) {
    const adminConfig = getAdminConfig(state);
    const canManage = haveISystemPermission(state, {permission: Permissions.MANAGE_SYSTEM});

    return {
        findings: getFindings(state),
        mutedFindings: getMutedFindings(state),
        lastEvaluatedAt: getLastEvaluatedAt(state),
        canManage,
        automaticChecks: adminConfig.SiteHealthSettings?.EnableAutomaticChecks,
        automaticChecksSetByEnv: Boolean(getEnvironmentConfig(state)?.SiteHealthSettings?.EnableAutomaticChecks),
        restrictSystemAdmin: Boolean(adminConfig.ExperimentalSettings?.RestrictSystemAdmin),
        jobs: state.entities.jobs.jobs,
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            getHealthFindings,
            muteHealthFinding,
            unmuteHealthFinding,
            createJob,
            getJobsByType,
            patchConfig,
        }, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(HealthDashboard);
