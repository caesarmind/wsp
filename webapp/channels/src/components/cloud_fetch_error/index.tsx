// See LICENSE.txt for license information.

import React from 'react';
import {FormattedMessage} from 'react-intl';
import {useDispatch, useSelector} from 'react-redux';

import {Button} from '@workspace/compass-ui/components/button';

import {isCurrentLicenseCloud} from 'workspace-redux/selectors/entities/cloud';

import {retryFailedCloudFetches} from 'actions/cloud';

import './cloud_fetch_error.scss';

export default function CloudFetchError() {
    const dispatch = useDispatch();
    const isCloud = useSelector(isCurrentLicenseCloud);
    if (!isCloud) {
        return null;
    }

    return (<div className='CloudFetchError '>
        <div className='CloudFetchError__header '>
            <FormattedMessage
                id='cloud.fetch_error'
                defaultMessage='Error fetching billing data. Please try again later.'
            />
        </div>
        <Button
            emphasis='primary'
            onClick={() => {
                dispatch(retryFailedCloudFetches());
            }}
        >
            <FormattedMessage
                id='cloud.fetch_error.retry'
                defaultMessage='Retry'
            />
        </Button>
    </div>);
}
