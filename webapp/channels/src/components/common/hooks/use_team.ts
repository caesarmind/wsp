// See LICENSE.txt for license information.

import type {Team} from '@workspace/types/teams';

import {getTeam as getTeamAction, getTeamByName as getTeamByNameAction} from 'workspace-redux/actions/teams';
import {getTeam as getTeamSelector, getTeamByName as getTeamByNameSelector} from 'workspace-redux/selectors/entities/teams';

import {makeUseEntity} from 'components/common/hooks/useEntity';

export const useTeam = makeUseEntity<Team>({
    name: 'useTeam',
    fetch: getTeamAction,
    selector: getTeamSelector,
});

export const useTeamByName = makeUseEntity<Team>({
    name: 'useTeamByName',
    fetch: getTeamByNameAction,
    selector: getTeamByNameSelector,
});
