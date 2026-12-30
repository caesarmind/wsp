// See LICENSE.txt for license information.

import React from 'react';

import type {Emoji} from '@workspace/types/emojis';

import {SharedContext} from './context';

export function useEmojiUrl(emoji?: Emoji) {
    const context = React.useContext(SharedContext);

    return context.useEmojiUrl(emoji);
}
