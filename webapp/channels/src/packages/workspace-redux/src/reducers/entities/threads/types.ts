import type {UserThread, ThreadsState} from '@workspace/types/threads';

export type ExtraData = {
    threadsToDelete?: UserThread[];
    threads: ThreadsState['threads'];
    threadsInTeam?: ThreadsState['threadsInTeam'];
};
