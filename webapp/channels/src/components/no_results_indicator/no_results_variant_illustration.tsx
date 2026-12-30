// See LICENSE.txt for license information.

import React from 'react';

import DraftsEmptyIllustration from '@workspace/compass-ui/illustrations/drafts-empty';
import FileSearchEmptyIllustration from '@workspace/compass-ui/illustrations/file-search-empty';
import GroupIllustration from '@workspace/compass-ui/illustrations/group';
import GroupsIllustration from '@workspace/compass-ui/illustrations/groups';
import MentionsEmptyIllustration from '@workspace/compass-ui/illustrations/mentions-empty';
import MessageSearchEmptyIllustration from '@workspace/compass-ui/illustrations/message-search-empty';
import PinnedEmptyIllustration from '@workspace/compass-ui/illustrations/pinned-empty';
import SavedEmptyIllustration from '@workspace/compass-ui/illustrations/saved-empty';
import ScheduledEmptyIllustration from '@workspace/compass-ui/illustrations/scheduled-empty';
import SearchIllustration from '@workspace/compass-ui/illustrations/search';
import ThreadsEmptyIllustration from '@workspace/compass-ui/illustrations/threads-empty';

import {NoResultsVariant} from './types';

type IllustrationComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const compassVariantIllustrations: Partial<Record<NoResultsVariant, IllustrationComponent>> = {
    [NoResultsVariant.Search]: MessageSearchEmptyIllustration,
    [NoResultsVariant.Files]: FileSearchEmptyIllustration,
    [NoResultsVariant.ChannelSearch]: SearchIllustration,
    [NoResultsVariant.Mentions]: MentionsEmptyIllustration,
    [NoResultsVariant.MentionsFiltered]: MentionsEmptyIllustration,
    [NoResultsVariant.FlaggedPosts]: SavedEmptyIllustration,
    [NoResultsVariant.PinnedPosts]: PinnedEmptyIllustration,
    [NoResultsVariant.ChannelFiles]: FileSearchEmptyIllustration,
    [NoResultsVariant.ChannelFilesFiltered]: FileSearchEmptyIllustration,
    [NoResultsVariant.UserGroups]: GroupsIllustration,
    [NoResultsVariant.UserGroupMembers]: GroupIllustration,
    [NoResultsVariant.UserGroupsArchived]: GroupsIllustration,
};

export function renderNoResultsVariantIllustration(variant: NoResultsVariant): React.ReactNode {
    const Illustration = compassVariantIllustrations[variant];
    if (Illustration) {
        return <Illustration/>;
    }

    return null;
}

export {
    DraftsEmptyIllustration,
    ScheduledEmptyIllustration,
    ThreadsEmptyIllustration,
};
