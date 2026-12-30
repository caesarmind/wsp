// See LICENSE.txt for license information.

import type {RemoteClusterInfo} from '@workspace/types/shared_channels';

export type WorkspaceWithStatus = RemoteClusterInfo & {pendingSave?: boolean};
