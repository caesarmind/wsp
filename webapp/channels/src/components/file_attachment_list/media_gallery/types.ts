// See LICENSE.txt for license information.

import type {FileInfo} from '@workspace/types/files';

export type TileKind = 'image' | 'video';

export type ClassifiedFile = {
    file: FileInfo;
    kind: TileKind;
};
