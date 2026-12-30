// See LICENSE.txt for license information.

/// <reference types="cypress" />

declare namespace Cypress {
    type AdminConfig = import('@workspace/types/config').AdminConfig;
    type AnalyticsRow = import('@workspace/types/admin').AnalyticsRow;
    type Bot = import('@workspace/types/bots').Bot;
    type BotPatch = import('@workspace/types/bots').BotPatch;
    type Channel = import('@workspace/types/channels').Channel;
    type ClusterInfo = import('@workspace/types/admin').ClusterInfo;
    type Client = import('./client-impl').E2EClient;
    type ClientLicense = import('@workspace/types/config').ClientLicense;
    type ChannelMembership = import('@workspace/types/channels').ChannelMembership;
    type ChannelType = import('@workspace/types/channels').ChannelType;
    type IncomingWebhook = import('@workspace/types/integrations').IncomingWebhook;
    type OutgoingWebhook = import('@workspace/types/integrations').OutgoingWebhook;
    type Permissions = string[];
    type PluginManifest = import('@workspace/types/plugins').PluginManifest;
    type PluginsResponse = import('@workspace/types/plugins').PluginsResponse;
    type PreferenceType = import('@workspace/types/preferences').PreferenceType;
    type Product = import('@workspace/types/cloud').Product;
    type Role = import('@workspace/types/roles').Role;
    type Scheme = import('@workspace/types/schemes').Scheme;
    type Session = import('@workspace/types/sessions').Session;
    type Subscription = import('@workspace/types/cloud').Subscription;
    type Team = import('@workspace/types/teams').Team;
    type TeamMembership = import('@workspace/types/teams').TeamMembership;
    type TermsOfService = import('@workspace/types/terms_of_service').TermsOfService;
    type UserProfile = import('@workspace/types/users').UserProfile;
    type UserStatus = import('@workspace/types/users').UserStatus;
    type UserCustomStatus = import('@workspace/types/users').UserCustomStatus;
    type UserAccessToken = import('@workspace/types/users').UserAccessToken;
    type DeepPartial = import('@workspace/types/utilities').DeepPartial;
    type Group = import('@workspace/types/groups').Group;
    interface Chainable {
        tab: (options?: {shift?: boolean}) => Chainable<JQuery>;
    }
}
