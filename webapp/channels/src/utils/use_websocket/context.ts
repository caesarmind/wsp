import React from 'react';

import type {WebSocketClient} from '@workspace/client';

export const WebSocketContext = React.createContext<WebSocketClient>(null!);
