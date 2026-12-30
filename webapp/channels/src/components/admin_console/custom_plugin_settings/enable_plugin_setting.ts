// See LICENSE.txt for license information.

import type {PluginRedux, PluginSetting} from '@workspace/types/plugins';

import {getPluginEnabledConfigKey} from '../schema_admin_settings';
import type {AdminDefinitionSetting} from '../types';

export default function getEnablePluginSetting(plugin: PluginRedux): Partial<AdminDefinitionSetting & PluginSetting> {
    return {
        type: 'bool',
        key: getPluginEnabledConfigKey(plugin.id),
        label: '',
        isHidden: true,
    };
}
