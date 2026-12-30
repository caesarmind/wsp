// See LICENSE.txt for license information.

import React from 'react';
import styled from 'styled-components';

import {AlertOutlineIcon, AlertCircleOutlineIcon} from '@workspace/compass-icons/components';
import {PostPriority} from '@workspace/types/posts';

type Props = {
    priority?: PostPriority;
    className?: string;
};

const Badge = styled.span<{$priority: PostPriority}>`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 20px;
    width: 20px;
    margin-left: 8px;
    min-width: 20px;
    border-radius: 10px;
    color: #fff;

    background-color: ${(props) => {
        return props.$priority === PostPriority.URGENT ? 'rgb(var(--semantic-color-danger))' : 'rgb(var(--semantic-color-info))';
    }}
`;

export default function PriorityLabel({priority, className}: Props) {
    if (priority !== PostPriority.URGENT && priority !== PostPriority.IMPORTANT) {
        return null;
    }

    return (
        <Badge
            className={className}
            $priority={priority}
        >
            {priority === PostPriority.URGENT ? (
                <AlertOutlineIcon size={14}/>
            ) : (
                <AlertCircleOutlineIcon size={14}/>
            )}
        </Badge>
    );
}
