// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package wsapi

import (
	"strings"

	"github.com/workspace/workspace/server/public/model"
)

func IsDMWith(userID string, channel *model.Channel) bool {
	return channel != nil &&
		channel.Type == model.ChannelTypeDirect &&
		userID != "" &&
		strings.Contains(channel.Name, userID)
}
