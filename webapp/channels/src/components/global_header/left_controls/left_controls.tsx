// See LICENSE.txt for license information.

import React, {type JSX} from 'react';

import {isDesktopApp} from '@workspace/shared/utils/user_agent';
import type {ProductIdentifier} from '@workspace/types/products';

import HistoryButtons from './history_buttons';
import {ProductHeading} from './product_branding';
import ProductSwitcherMenu from './switch_product_menu';

import './left_controls.scss';

type Props = {
    productId: ProductIdentifier;
};

const LeftControls = (props: Props): JSX.Element => (
    <div className='globalHeader-leftControls'>
        <ProductHeading/>
        <ProductSwitcherMenu productId={props.productId}/>
        {isDesktopApp() && <HistoryButtons/>}
    </div>
);

export default LeftControls;
