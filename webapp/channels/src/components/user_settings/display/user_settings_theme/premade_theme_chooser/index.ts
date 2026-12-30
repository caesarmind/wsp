// See LICENSE.txt for license information.

import {connect} from 'react-redux';

import {getAllowedThemeKeys} from 'workspace-redux/selectors/entities/preferences';

import type {GlobalState} from 'types/store';

import PremadeThemeChooser from './premade_theme_chooser';

function mapStateToProps(state: GlobalState) {
    return {
        allowedThemes: getAllowedThemeKeys(state),
    };
}

export default connect(mapStateToProps)(PremadeThemeChooser);
