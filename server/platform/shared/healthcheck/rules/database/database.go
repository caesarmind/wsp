// See LICENSE.txt for license information.

package database

import (
	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/v8/platform/shared/healthcheck"
)

func init() {
	healthcheck.Register(
		dbNoReadReplica,
		dbNoSearchReplica,
		dbTraceOn,
		dbMaxOpenConnsLow,
		dbQueryTimeoutHigh,
		dbHAFailoverStormRisk,
		dbPostgresUnsupported,
		dbMySQLUnsupported,
		dbPoolSaturated,
		dbPostsDeadTuples,
		dbReplicaUnused,
		dbIdleExceedsOpen,
	)
}

const (
	databaseConsolePath = "/admin_console/environment/database"
	databaseDocsURL     = "https://docs.workspace.com/administration-guide/configure/environment-configuration-settings.html#database"

	dataSourceReplicasSubject       = "SqlSettings.DataSourceReplicas"
	dataSourceSearchReplicasSubject = "SqlSettings.DataSourceSearchReplicas"
	maxOpenConnsSubject             = "SqlSettings.MaxOpenConns"
)

func unknownConfig() healthcheck.Result {
	return healthcheck.Unknown(healthcheck.ReasonConfigUnavailable)
}

func unknownStats() healthcheck.Result {
	return healthcheck.Unknown(healthcheck.ReasonStatsUnavailable)
}

func unknownDiagnostics() healthcheck.Result {
	return healthcheck.Unknown(healthcheck.ReasonDiagnosticsUnavailable)
}

func maxOpenConns(s *healthcheck.Snapshot) (int, bool) {
	return s.ConfigInt(func(cfg *model.Config) *int { return cfg.SqlSettings.MaxOpenConns })
}
