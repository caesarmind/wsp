// See LICENSE.txt for license information.

import React from 'react';

import './description.scss';

type Props = {
    children: React.ReactNode | readonly React.ReactNode[];
};

const Description = (props: Props) => {
    return (<p className='PreparingWorkspaceDescription'>
        {props.children}
    </p>);
};

export default Description;
