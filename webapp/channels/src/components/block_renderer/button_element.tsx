// See LICENSE.txt for license information.

import React, {useCallback, useContext, useState} from 'react';
import {useSelector} from 'react-redux';

import {Button} from '@workspace/compass-ui/components/button';
import {WithTooltip} from '@workspace/shared/components/tooltip';
import type {MmButtonBlock} from '@workspace/types/mm_blocks';

import {getTheme} from 'workspace-redux/selectors/entities/preferences';

import Markdown from 'components/markdown';

import {MmBlocksInteractionsDisabledContext} from './context';
import type {ActionHandler} from './types';
import {wsBlocksButtonClassName, wsBlocksButtonInlineStyle} from './utils/button';

const buttonMarkdownOptions = {
    mentionHighlight: false,
    markdown: false,
};

type ButtonElementProps = {
    element: MmButtonBlock;
    onAction: ActionHandler;
};

export const ButtonElement = ({element, onAction}: ButtonElementProps) => {
    const theme = useSelector(getTheme);
    const interactionsDisabled = useContext(MmBlocksInteractionsDisabledContext);
    const [isExecuting, setIsExecuting] = useState(false);

    const handleClick = useCallback(async () => {
        if (interactionsDisabled || isExecuting || !element.text || !element.action_id) {
            return;
        }
        setIsExecuting(true);
        try {
            await onAction(element.action_id, undefined, element.query, element.cookie);
        } finally {
            setIsExecuting(false);
        }
    }, [element.action_id, element.cookie, element.query, element.text, interactionsDisabled, isExecuting, onAction]);

    if (!element.text || (!element.action_id)) {
        return null;
    }

    const button = (
        <Button
            type='button'
            size='medium'
            emphasis={element.style === 'primary' ? 'primary' : 'tertiary'}
            destructive={element.style === 'danger'}
            className={wsBlocksButtonClassName(element.style)}
            style={wsBlocksButtonInlineStyle(element.style, theme)}
            onClick={handleClick}
            disabled={interactionsDisabled || element.disabled === true}
            loading={isExecuting}
            aria-busy={isExecuting || undefined}
        >
            <Markdown
                message={element.text}
                options={buttonMarkdownOptions}
            />
        </Button>
    );

    if (!element.tooltip) {
        return button;
    }

    return (
        <WithTooltip title={element.tooltip}>
            {button}
        </WithTooltip>
    );
};
