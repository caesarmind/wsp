// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.

package tools

// AccessMode represents the security access level for MCP operations
type AccessMode string

const (
	// AccessModeLocal indicates the mode has local filesystem access and can execute local operations
	AccessModeLocal AccessMode = "local"
	// AccessModeRemote indicates the mode operates over network and has security restrictions
	AccessModeRemote AccessMode = "remote"
)
