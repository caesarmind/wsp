// See LICENSE.txt for license information.

import type {GlobalState} from '@workspace/types/store';

export const emptyLimits: () => GlobalState['entities']['cloud']['limits'] = () => ({
    limitsLoaded: true,
    limits: {},
});
