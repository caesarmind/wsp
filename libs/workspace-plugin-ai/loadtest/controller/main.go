// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package controller

import (
	ltplugins "github.com/workspace/workspace-load-test-ng/loadtest/plugins"
)

func init() {
	ltplugins.RegisterController(ltplugins.TypeSimulController, func() ltplugins.Controller {
		return NewSimulController()
	})
}
