// See LICENSE.txt for license information.

package rules

import (
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/auth"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/cluster"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/compliance"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/database"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/jobs"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/license"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/notifications"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/platform"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/search"
	_ "github.com/workspace/workspace/server/v8/platform/shared/healthcheck/rules/version"
)
