// See LICENSE.txt for license information.

import React from 'react';
import {FormattedMessage} from 'react-intl';

import {BellOffOutlineIcon, BellOutlineIcon} from '@workspace/compass-icons/components';
import {Button} from '@workspace/compass-ui/components/button';
import {Icon} from '@workspace/compass-ui/components/icon';
import type {HealthFinding} from '@workspace/types/health';

import {isHealthFindingMuted, isHealthFindingOpen} from 'workspace-redux/utils/health_utils';

type Props = {
    finding: HealthFinding;
    onMute: (fingerprint: string) => void;
    onUnmute: (fingerprint: string) => void;
};

const MuteButton = ({finding, onMute, onUnmute}: Props) => {
    const muted = isHealthFindingMuted(finding);
    if (!muted && !isHealthFindingOpen(finding)) {
        return null;
    }

    const BellIcon = muted ? BellOutlineIcon : BellOffOutlineIcon;

    return (
        <Button
            className='HealthFinding__muteButton'
            emphasis='dim'
            size='small'
            leadingIcon={<Icon glyph={<BellIcon/>}/>}
            onClick={() => (muted ? onUnmute : onMute)(finding.fingerprint)}
        >
            {muted ? (
                <FormattedMessage
                    id='admin.health_dashboard.mute.unmute'
                    defaultMessage='Unmute'
                />
            ) : (
                <FormattedMessage
                    id='admin.health_dashboard.mute.mute'
                    defaultMessage='Mute'
                />
            )}
        </Button>
    );
};

export default MuteButton;
