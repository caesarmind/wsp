// See LICENSE.txt for license information.

import {connect} from 'react-redux';

import type {FileInfo} from '@workspace/types/files';

import {getFile, isFileRejected} from 'workspace-redux/selectors/entities/files';
import {getConfig} from 'workspace-redux/selectors/entities/general';

import type {GlobalState} from 'types/store';

import FileCard from './file_card';

type OwnProps = {
    id: FileInfo['id'];
};

function mapStateToProps(state: GlobalState, ownProps: OwnProps) {
    const file = getFile(state, ownProps.id);
    const config = getConfig(state);

    return {
        file,
        enableSVGs: config.EnableSVGs === 'true',
        isFileRejected: isFileRejected(state, ownProps.id),
    };
}

export default connect(mapStateToProps)(FileCard);
