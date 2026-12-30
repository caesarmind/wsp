// See LICENSE.txt for license information.

import type {GlobalState} from 'types/store';

export function isAddChannelCtaDropdownOpen(state: GlobalState) {
    return state.views.addChannelCtaDropdown.isOpen;
}
