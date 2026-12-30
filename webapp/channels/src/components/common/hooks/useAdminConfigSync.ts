// See LICENSE.txt for license information.

import {useCallback, useEffect} from 'react';
import {useDispatch} from 'react-redux';

import type {WebSocketMessage} from '@workspace/client';
import {WebSocketEvents} from '@workspace/client';

import {getConfig} from 'workspace-redux/actions/admin';

import {useWebSocket, useWebSocketClient} from 'utils/use_websocket/hooks';

/**
 * Subscribes to config_changed WebSocket events and reconnects, re-fetching
 * the full admin config each time so the in-memory state stays current.
 */
export default function useAdminConfigSync() {
    const dispatch = useDispatch();
    const wsClient = useWebSocketClient();

    const refetch = useCallback(() => {
        dispatch(getConfig());
    }, [dispatch]);

    const handleWebSocketMessage = useCallback((msg: WebSocketMessage) => {
        if (msg.event === WebSocketEvents.ConfigChanged) {
            refetch();
        }
    }, [refetch]);

    useWebSocket({handler: handleWebSocketMessage});

    useEffect(() => {
        wsClient.addReconnectListener(refetch);
        return () => {
            wsClient.removeReconnectListener(refetch);
        };
    }, [wsClient, refetch]);
}
