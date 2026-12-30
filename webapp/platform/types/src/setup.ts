// See LICENSE.txt for license information.

export type CompleteOnboardingRequest = {
    organization: string;
    install_plugins: string[];
    site_url?: string;
};
