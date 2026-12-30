// See LICENSE.txt for license information.

export const FEEDBACK_EMAIL = 'test@example.com';
export const ABOUT_LINK = 'https://workspace.com/pl/about-workspace';
export const ASK_COMMUNITY_LINK = 'https://workspace.com/pl/default-ask-workspace-community/';
export const HELP_LINK = 'https://workspace.com/pl/help/';
export const PRIVACY_POLICY_LINK = 'https://workspace.com/pl/privacy-policy/';
export const TERMS_OF_SERVICE_LINK = 'https://workspace.com/pl/terms-of-use/';
export const WORKSPACE_DOCUMENTATION = '/_documentation/';

export const CLOUD = 'Cloud';
export const E20 = 'E20';
export const TEAM = 'Team';

export const FixedPublicLinks = {
    TermsOfService: 'https://workspace.com/pl/terms-of-use/',
    PrivacyPolicy: 'https://workspace.com/pl/privacy-policy/',
};

export const SupportSettings = {
    ABOUT_LINK,
    ASK_COMMUNITY_LINK,
    HELP_LINK,
    PRIVACY_POLICY_LINK,
    TERMS_OF_SERVICE_LINK,
    WORKSPACE_DOCUMENTATION,
};

export const FixedCloudConfig = {
    EmailSettings: {
        FEEDBACK_EMAIL,
    },
    SupportSettings,
};

export const ServerEdition = {
    CLOUD,
    E20,
    TEAM,
};

export const Constants = {
    FixedCloudConfig,
    ServerEdition,
};

export const CustomStatusDuration = {
    DONT_CLEAR: '',
    THIRTY_MINUTES: 'thirty_minutes',
    ONE_HOUR: 'one_hour',
    FOUR_HOURS: 'four_hours',
    TODAY: 'today',
    THIS_WEEK: 'this_week',
    DATE_AND_TIME: 'date_and_time',
};

export default Constants;
