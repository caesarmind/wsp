import React, {useContext} from 'react';

import {MmBlocksChildLayoutContext} from './context';

export const DividerBlock = () => {
    const childLayout = useContext(MmBlocksChildLayoutContext);
    if (childLayout === 'row') {
        return (
            <div
                className='mm-blocks-divider mm-blocks-divider--vertical'
                role='separator'
                aria-orientation='vertical'
            />
        );
    }
    return <hr className='mm-blocks-divider'/>;
};
