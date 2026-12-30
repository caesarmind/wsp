// See LICENSE.txt for license information.

import {WORKSPACE_ALIAS, WORKSPACE_PORT} from './constants';

// Test-oriented MM_* config the Workspace server container starts with by default,
// merged under testConfig.serverEnv (WS_ENV) so callers can still override any of it.
//
// SiteURL defaults to the Docker network alias but, unlike structuralEnv() in
// workspace_container.ts, lives at this overridable tier so pw.ensureSiteUrl() can flip it
// to a host-reachable URL via restart when a spec needs one.
export const SERVER_ENV_BASELINE: Record<string, string> = {
    WS_SERVICEENVIRONMENT: 'test',
    WS_CLUSTERSETTINGS_READONLYCONFIG: 'false',
    WS_CONNECTEDWORKSPACESSETTINGS_ENABLEREMOTECLUSTERSERVICE: 'true',
    WS_CONNECTEDWORKSPACESSETTINGS_ENABLESHAREDWORKSPACES: 'true',
    WS_LOGSETTINGS_CONSOLELEVEL: 'DEBUG',
    WS_LOGSETTINGS_ENABLEDIAGNOSTICS: 'false',
    WS_PLUGINSETTINGS_ENABLEUPLOADS: 'true',
    WS_SERVICESETTINGS_ALLOWCORSFROM: '*',
    WS_SERVICESETTINGS_ALLOWEDUNTRUSTEDINTERNALCONNECTIONS: 'keycloak elasticsearch opensearch minio azurite webhook',
    WS_SERVICESETTINGS_ENABLELOCALMODE: 'true',
    WS_SERVICESETTINGS_ENABLESECURITYFIXALERT: 'false',
    WS_SERVICESETTINGS_ENABLETESTING: 'true',
    WS_SERVICESETTINGS_SITEURL: `http://${WORKSPACE_ALIAS}:${WORKSPACE_PORT}`,
};
