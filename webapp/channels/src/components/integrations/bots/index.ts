// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import type {Bot as BotType} from '@workspace/types/bots';
import type {UserProfile} from '@workspace/types/users';

import {loadBots, disableBot, enableBot} from 'workspace-redux/actions/bots';
import {getAppsBotIDs as fetchAppsBotIDs} from 'workspace-redux/actions/integrations';
import {createUserAccessToken, revokeUserAccessToken, enableUserAccessToken, disableUserAccessToken, getUserAccessTokensForUser, getProfilesByIds, rotateUserAccessToken} from 'workspace-redux/actions/users';
import {appsEnabled} from 'workspace-redux/selectors/entities/apps';
import {getExternalBotAccounts} from 'workspace-redux/selectors/entities/bots';
import {getConfig} from 'workspace-redux/selectors/entities/general';
import {getAppsBotIDs} from 'workspace-redux/selectors/entities/integrations';
import * as UserSelectors from 'workspace-redux/selectors/entities/users';

import {openModal} from 'actions/views/modals';
import {getPluginDisplayName} from 'selectors/plugins';

import type {GlobalState} from 'types/store';

import Bots from './bots';

function mapStateToProps(state: GlobalState) {
    const config = getConfig(state);
    const createBots = config.EnableBotAccountCreation === 'true';
    const maxLifetimeDays = parseInt(config.MaximumPersonalAccessTokenLifetimeDays || '0', 10);
    const bots = getExternalBotAccounts(state);
    const botValues = Object.values(bots);
    const owners = botValues.
        reduce((result: Record<string, UserProfile>, bot: BotType) => {
            result[bot.user_id] = UserSelectors.getUser(state, bot.owner_id);
            return result;
        }, {});
    const users = botValues.
        reduce((result: Record<string, UserProfile>, bot: BotType) => {
            result[bot.user_id] = UserSelectors.getUser(state, bot.user_id);
            return result;
        }, {});
    const pluginDisplayNames = botValues.
        reduce((result: Record<string, string>, bot: BotType) => {
            result[bot.user_id] = getPluginDisplayName(state, bot.owner_id);
            return result;
        }, {});

    return {
        createBots,
        bots,
        accessTokens: state.entities.admin.userAccessTokensByUser,
        owners,
        users,
        pluginDisplayNames,
        appsBotIDs: getAppsBotIDs(state),
        appsEnabled: appsEnabled(state),
        maxLifetimeDays: Number.isFinite(maxLifetimeDays) ? maxLifetimeDays : 0,
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            fetchAppsBotIDs,
            loadBots,
            getUserAccessTokensForUser,
            createUserAccessToken,
            revokeUserAccessToken,
            enableUserAccessToken,
            disableUserAccessToken,
            rotateUserAccessToken,
            getProfilesByIds,
            disableBot,
            enableBot,
            openModal,
        }, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(Bots);
