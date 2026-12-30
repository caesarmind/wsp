// See LICENSE.txt for license information.

import type {GlobalState} from '@workspace/types/store';

import {getConfig, getLicense} from 'workspace-redux/selectors/entities/general';

import {isMinimumEnterpriseAdvancedLicense} from 'utils/license_utils';

export function isAnonymousURLEnabled(state: GlobalState): boolean {
    const license = getLicense(state);
    const config = getConfig(state);

    return (
        config.UseAnonymousURLs === 'true' &&
        isMinimumEnterpriseAdvancedLicense(license)
    );
}
