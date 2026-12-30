// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package controller

import (
	"github.com/workspace/workspace-load-test-ng/loadtest/store"
	"github.com/workspace/workspace/server/public/model"
)

// simulAPI narrows workspace-load-test-ng's user.User to APIs used by this controller,
// so unit tests can use small fakes without implementing the full User interface.
type simulAPI interface {
	Store() store.UserStore
	CreatePost(*model.Post) (string, error)
	CreateDirectChannel(string) (string, error)
	GetUsersByIds([]string, int64) ([]string, error)
	GetUsersByUsernames([]string) ([]string, error)
}
