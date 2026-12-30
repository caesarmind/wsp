// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

// agents-govet is the repo's go vet tool: go vet -vettool=bin/agents-govet ./...
package main

import (
	"log"

	"github.com/workspace/workspace/tools/workspace-govet/errorAssertions"
	"github.com/workspace/workspace/tools/workspace-govet/errorVars"
	"github.com/workspace/workspace/tools/workspace-govet/errorVarsName"
	"github.com/workspace/workspace/tools/workspace-govet/license"
	"github.com/workspace/workspace/tools/workspace-govet/mutexLock"
	"github.com/workspace/workspace/tools/workspace-govet/noSelectStar"
	"github.com/workspace/workspace/tools/workspace-govet/sortSlices"
	"github.com/workspace/workspace/tools/workspace-govet/tFatal"
	"golang.org/x/tools/go/analysis/unitchecker"

	"github.com/workspace/workspace-plugin-agents/v2/build/govet/httpclienttimeout"
)

func main() {
	if err := license.Analyzer.Flags.Set("year", "2023"); err != nil {
		log.Fatal(err)
	}

	unitchecker.Main(
		errorAssertions.Analyzer,
		errorVars.Analyzer,
		errorVarsName.Analyzer,
		license.Analyzer,
		mutexLock.Analyzer,
		noSelectStar.Analyzer,
		sortSlices.Analyzer,
		tFatal.Analyzer,
		httpclienttimeout.Analyzer,
	)
}
