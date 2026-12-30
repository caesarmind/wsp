// See LICENSE.txt for license information.

import classNames from 'classnames';
import React, {useContext} from 'react';

import type {MmTextBlock} from '@workspace/types/mm_blocks';

import Markdown from 'components/markdown';

import {MmBlocksInlineMarkdownActionsContext, MmBlocksInteractionsDisabledContext} from './context';

type TextBlockProps = {block: MmTextBlock; postId: string};

function wsTextBlockClassNames(block: MmTextBlock): string {
    return classNames('mm-blocks-text', {
        'mm-blocks-text--subtle': block.is_subtle,
        'mm-blocks-text--small': block.size === 'small',
    });
}

export const TextBlock = ({block, postId}: TextBlockProps) => {
    const {wsBlocksActionCookie, integrationFormat} = useContext(MmBlocksInlineMarkdownActionsContext);
    const interactionsDisabled = useContext(MmBlocksInteractionsDisabledContext);
    if (!block.text) {
        return null;
    }
    return (
        <div className={wsTextBlockClassNames(block)}>
            <Markdown
                message={block.text}
                postId={postId}
                allowInlineActions={!interactionsDisabled}
                wsBlocksActionCookie={wsBlocksActionCookie}
                integrationFormat={integrationFormat}
            />
        </div>
    );
};
