package main

import (
	"os"

	"github.com/workspace/morph/drivers"
	"github.com/pkg/errors"

	"github.com/workspace/morph"

	"github.com/workspace/morph/commands"
)

func main() {
	if err := commands.RootCmd().Execute(); err != nil {
		var databaseErr *drivers.DatabaseError
		if errors.As(errors.Cause(err), &databaseErr) {
			morph.ErrorLogger.Fprintf(os.Stderr, "An Error Occurred: This and all later migrations have been cancelled\n")
		} else {
			morph.ErrorLogger.Fprintf(os.Stderr, "An Error Occurred:\n")
		}
		_, _ = morph.ErrorLoggerLight.Fprintf(os.Stderr, "--> %v\n", err)
		os.Exit(1)
	}
}
