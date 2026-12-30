// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import {setStatus} from 'workspace-redux/actions/users';
import {getCurrentTimezone} from 'workspace-redux/selectors/entities/timezone';
import {getCurrentUserId} from 'workspace-redux/selectors/entities/users';

import {makeAsyncComponent} from 'components/async_load';

import type {GlobalState} from 'types/store';

const DndCustomTimePicker = makeAsyncComponent('DndCustomTimePicker', () => import('./dnd_custom_time_picker_modal'));

function mapStateToProps(state: GlobalState) {
    const userId = getCurrentUserId(state);
    const timezone = getCurrentTimezone(state);

    return {
        userId,
        timezone,
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            setStatus,
        }, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(DndCustomTimePicker);
