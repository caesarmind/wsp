// See LICENSE.txt for license information.

import React, {useMemo} from 'react';

import type {Emoji} from '@workspace/types/emojis';

/* eslint-disable no-underscore-dangle */

export interface SharedContextValue {
    useEmojiByName: (name: string) => Emoji | undefined;
    useEmojiUrl: (emoji?: Emoji) => string;
}

declare global {
    interface Window {
        __WORKSPACE_SHARED_CONTEXT__: React.Context<SharedContextValue> | undefined;
    }
}

// If multiple copies of the shared package happen to be loaded, this makes them share the same context. In practice,
// // this should never happen because the web app is supposed to provide the only copy of @workspace/shared,
// but I borrowed the idea from React Intl.
export const SharedContext = window?.__WORKSPACE_SHARED_CONTEXT__ ?? (
    window.__WORKSPACE_SHARED_CONTEXT__ = React.createContext<SharedContextValue>(
        null as unknown as SharedContextValue,
    )
);
SharedContext.displayName = 'WorkspaceSharedContext';

export interface SharedProviderProps extends SharedContextValue {
    children?: React.ReactNode;
}

export function SharedProvider({
    children,
    useEmojiByName,
    useEmojiUrl,
}: SharedProviderProps) {
    const contextValue = useMemo(() => ({
        useEmojiByName,
        useEmojiUrl,
    }), [useEmojiByName, useEmojiUrl]);

    return <SharedContext.Provider value={contextValue}>{children}</SharedContext.Provider>;
}
