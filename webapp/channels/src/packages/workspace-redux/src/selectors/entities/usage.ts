import type {CloudUsage} from '@workspace/types/cloud';
import type {GlobalState} from '@workspace/types/store';

export function getUsage(state: GlobalState): CloudUsage {
    return state.entities.usage;
}
