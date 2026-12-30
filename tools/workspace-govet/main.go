// Copyright (c) 2015-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package main

import (
	"github.com/workspace/workspace/tools/workspace-govet/apiAuditLogs"
	"github.com/workspace/workspace/tools/workspace-govet/appErrorReturn"
	"github.com/workspace/workspace/tools/workspace-govet/concurrentIndex"
	"github.com/workspace/workspace/tools/workspace-govet/configtelemetry"
	"github.com/workspace/workspace/tools/workspace-govet/constantRegexp"
	"github.com/workspace/workspace/tools/workspace-govet/emptyInterface"
	"github.com/workspace/workspace/tools/workspace-govet/emptyStrCmp"
	"github.com/workspace/workspace/tools/workspace-govet/equalLenAsserts"
	"github.com/workspace/workspace/tools/workspace-govet/errorAssertions"
	"github.com/workspace/workspace/tools/workspace-govet/errorVars"
	"github.com/workspace/workspace/tools/workspace-govet/errorVarsName"
	"github.com/workspace/workspace/tools/workspace-govet/immut"
	"github.com/workspace/workspace/tools/workspace-govet/inconsistentReceiverName"
	"github.com/workspace/workspace/tools/workspace-govet/license"
	"github.com/workspace/workspace/tools/workspace-govet/mlogFieldNaming"
	"github.com/workspace/workspace/tools/workspace-govet/mutexLock"
	"github.com/workspace/workspace/tools/workspace-govet/noSelectStar"
	"github.com/workspace/workspace/tools/workspace-govet/openApiSync"
	"github.com/workspace/workspace/tools/workspace-govet/pointerToSlice"
	"github.com/workspace/workspace/tools/workspace-govet/rawSql"
	"github.com/workspace/workspace/tools/workspace-govet/requestCtxNaming"
	"github.com/workspace/workspace/tools/workspace-govet/sortSlices"
	"github.com/workspace/workspace/tools/workspace-govet/structuredLogging"
	"github.com/workspace/workspace/tools/workspace-govet/tFatal"
	"github.com/workspace/workspace/tools/workspace-govet/wraperrors"
	"golang.org/x/tools/go/analysis/unitchecker"
)

func main() {
	unitchecker.Main(
		license.Analyzer,
		license.EEAnalyzer,
		structuredLogging.Analyzer,
		mlogFieldNaming.Analyzer,
		// appErrorWhere.Analyzer,
		tFatal.Analyzer,
		equalLenAsserts.Analyzer,
		openApiSync.Analyzer,
		rawSql.Analyzer,
		inconsistentReceiverName.Analyzer,
		apiAuditLogs.Analyzer,
		immut.Analyzer,
		emptyInterface.Analyzer,
		emptyStrCmp.Analyzer,
		configtelemetry.Analyzer,
		errorAssertions.Analyzer,
		errorVarsName.Analyzer,
		errorVars.Analyzer,
		pointerToSlice.Analyzer,
		mutexLock.Analyzer,
		wraperrors.Analyzer,
		noSelectStar.Analyzer,
		requestCtxNaming.Analyzer,
		concurrentIndex.Analyzer,
		sortSlices.Analyzer,
		appErrorReturn.Analyzer,
		constantRegexp.Analyzer,
	)
}
