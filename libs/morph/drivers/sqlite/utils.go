package sqlite

import "github.com/workspace/morph/drivers"

func getDefaultConfig() *driverConfig {
	return &driverConfig{
		Config: drivers.Config{
			MigrationsTable:        "db_migrations",
			StatementTimeoutInSecs: 300,
			MigrationMaxSize:       defaultMigrationMaxSize,
		},
	}
}
