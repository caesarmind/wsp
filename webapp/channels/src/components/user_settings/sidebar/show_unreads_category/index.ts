// See LICENSE.txt for license information.

import {connect} from 'react-redux';

import type {PreferencesType} from '@workspace/types/preferences';

import {savePreferences} from 'workspace-redux/actions/preferences';
import {
    shouldShowUnreadsCategory,
} from 'workspace-redux/selectors/entities/preferences';
import {getCurrentUserId} from 'workspace-redux/selectors/entities/users';

import type {GlobalState} from 'types/store';

import ShowUnreadsCategory from './show_unreads_category';

export type OwnProps = {
    adminMode?: boolean;
    userId: string;
    userPreferences?: PreferencesType;
};

function mapStateToProps(state: GlobalState, props: OwnProps) {
    const userPreferences = props.adminMode && props.userPreferences ? props.userPreferences : undefined;
    return {
        userId: props.adminMode ? props.userId : getCurrentUserId(state),
        showUnreadsCategory: shouldShowUnreadsCategory(state, userPreferences),
    };
}

const mapDispatchToProps = {
    savePreferences,
};

export default connect(mapStateToProps, mapDispatchToProps)(ShowUnreadsCategory);
