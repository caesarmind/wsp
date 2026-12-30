// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package mcpserver

import (
	"context"
	"fmt"
	"runtime/debug"

	"github.com/workspace/workspace-plugin-agents/v2/mcpserver/auth"
	loggerlib "github.com/workspace/workspace-plugin-agents/v2/mcpserver/logger"
	"github.com/workspace/workspace-plugin-agents/v2/mcpserver/tools"
	"github.com/workspace/workspace/server/public/model"
	"github.com/modelcontextprotocol/go-sdk/mcp"
)

// WorkspaceInMemoryMCPServer wraps WorkspaceMCPServer for in-memory transport
// This server runs embedded within the plugin process and uses session-based authentication
type WorkspaceInMemoryMCPServer struct {
	*WorkspaceMCPServer
}

// NewInMemoryServer creates a new in-memory transport MCP server
// This server is designed to run embedded within the plugin process
// searchService and fileContentService are optional and can be nil when the
// corresponding capability is unavailable.
// allowStateChangingTools is a runtime predicate evaluated per request; a nil
// predicate means state-changing tools are not available.
func NewInMemoryServer(config InMemoryConfig, logger loggerlib.Logger, searchService tools.SemanticSearchService, fileContentService tools.FileContentService, allowStateChangingTools func() bool, pluginBackends tools.PluginBackends) (*WorkspaceInMemoryMCPServer, error) {
	if config.MMServerURL == "" {
		return nil, fmt.Errorf("workspace server URL cannot be empty for in-memory transport")
	}

	if logger == nil {
		var err error
		logger, err = loggerlib.CreateDefaultLogger()
		if err != nil {
			return nil, fmt.Errorf("failed to create default logger: %w", err)
		}
	}

	workspaceServer := &WorkspaceInMemoryMCPServer{
		WorkspaceMCPServer: &WorkspaceMCPServer{
			logger: logger,
			config: config,
		},
	}

	// Create session authentication provider for in-memory transport
	workspaceServer.authProvider = auth.NewSessionAuthenticationProvider(
		config.GetMMServerURL(),
		config.GetMMInternalServerURL(),
		logger,
	)

	// Create MCP server instance
	workspaceServer.mcpServer = mcp.NewServer(
		&mcp.Implementation{
			Name:    "workspace-mcp-server-embedded",
			Version: "0.1.0",
		},
		nil, // ServerOptions - keeping nil for now
	)

	// Register tools with remote access mode (embedded clients are treated as remote)
	workspaceServer.registerTools(tools.AccessModeRemote, searchService, fileContentService, allowStateChangingTools, pluginBackends)

	logger.Info("Created in-memory MCP server")

	return workspaceServer, nil
}

// CreateConnectionForUser creates a new in-memory transport connection for a specific user.
// Returns the client-side transport that should be used by the MCP client.
// Accepts either:
// - sessionID + tokenResolver: Creates authenticated connection
// - empty sessionID + nil tokenResolver: Creates unauthenticated connection (for tool discovery)
//
// The server side runs under ctx until the transport closes or ctx is done,
// and every tool call on the connection sees ctx's values.
func (s *WorkspaceInMemoryMCPServer) CreateConnectionForUser(ctx context.Context, userID, sessionID string, tokenResolver auth.TokenResolver) (*mcp.InMemoryTransport, error) {
	if userID == "" {
		return nil, fmt.Errorf("userID cannot be empty")
	}

	if sessionID != "" && tokenResolver != nil {
		ctx = context.WithValue(ctx, auth.SessionIDContextKey, sessionID)
		ctx = context.WithValue(ctx, auth.TokenResolverContextKey, tokenResolver)

		// Validate the session at connection time
		_, err := s.validateUserIdentity(ctx, userID)
		if err != nil {
			return nil, err
		}
	}

	// Create new in-memory transport pair
	serverTransport, clientTransport := mcp.NewInMemoryTransports()

	// Start the server with the server-side transport in a goroutine
	go func() {
		// Recover from panics to prevent silent failures
		defer func() {
			if r := recover(); r != nil {
				s.logger.Error("MCP server panicked",
					"user_id", userID,
					"panic", r,
					"stack", string(debug.Stack()))
			}
		}()

		s.logger.Debug("Starting MCP server for in-memory transport",
			"user_id", userID)

		// The server will run until the transport is closed
		if err := s.mcpServer.Run(ctx, serverTransport); err != nil {
			s.logger.Warn("In-memory MCP server stopped",
				"user_id", userID,
				"error", err)
		}
	}()

	s.logger.Debug("Created new in-memory transport for user",
		"user_id", userID)

	// Return the client-side transport
	return clientTransport, nil
}

func (s *WorkspaceInMemoryMCPServer) validateUserIdentity(ctx context.Context, expectedUserID string) (*model.User, error) {
	identityProvider, ok := s.authProvider.(auth.UserIdentityProvider)
	if !ok {
		return nil, fmt.Errorf("authentication provider does not support identity verification")
	}

	user, err := identityProvider.GetAuthenticatedUser(ctx)
	if err != nil {
		return nil, err
	}

	if user.Id != expectedUserID {
		return nil, fmt.Errorf("session token belongs to a different user: expected %s, got %s", expectedUserID, user.Id)
	}

	return user, nil
}
