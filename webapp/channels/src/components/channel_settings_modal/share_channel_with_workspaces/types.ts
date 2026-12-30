import type {RemoteClusterInfo} from '@workspace/types/shared_channels';

export type WorkspaceWithStatus = RemoteClusterInfo & {pendingSave?: boolean};
