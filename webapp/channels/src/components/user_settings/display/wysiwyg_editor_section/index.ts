// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import {savePreferences} from 'workspace-redux/actions/preferences';

import WysiwygEditorSection from './wysiwyg_editor_section';

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            savePreferences,
        }, dispatch),
    };
}

export default connect(null, mapDispatchToProps)(WysiwygEditorSection);
