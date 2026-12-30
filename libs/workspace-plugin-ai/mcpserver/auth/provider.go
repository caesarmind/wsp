// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package auth

import (
	"context"

	"github.com/workspace/workspace-plugin-agents/v2/mcpserver/logger"
	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/public/plugin"
)

// Context keys for passing data through context
type ContextKey string

const (
	// AuthTokenContextKey is used to store the validated auth token in context
	AuthTokenContextKey ContextKey = "auth_token"
	// SessionIDContextKey is used to store the session ID in context
	SessionIDContextKey ContextKey = "session_id"
	// TokenResolverContextKey is used to store a function that resolves sessionID to token
	TokenResolverContextKey ContextKey = "token_resolver"
	// UserIDContextKey is used to store the user ID in context for HTTP callbacks
	UserIDContextKey ContextKey = "user_id"
	// PluginContextKey stores the incoming HTTP *plugin.Context for audit fidelity
	PluginContextKey ContextKey = "plugin_context"
)

// WithPluginContext attaches the Workspace plugin.Context (IP, User-Agent,
// RequestId, SessionId) to ctx so MCP audit records carry full request metadata.
func WithPluginContext(ctx context.Context, pc *plugin.Context) context.Context {
	if pc == nil {
		return ctx
	}
	return context.WithValue(ctx, PluginContextKey, pc)
}

// PluginContextFromContext returns the *plugin.Context attached to ctx, or nil.
func PluginContextFromContext(ctx context.Context) *plugin.Context {
	pc, _ := ctx.Value(PluginContextKey).(*plugin.Context)
	return pc
}

// WithSessionID returns a context carrying the authenticated Workspace
// session used for policy checks.
func WithSessionID(ctx context.Context, sessionID string) context.Context {
	return context.WithValue(ctx, SessionIDContextKey, sessionID)
}

// SessionIDFromContext returns the authenticated Workspace session ID, or an
// empty string when the request has no session. Callers must fail closed when
// the result is empty.
func SessionIDFromContext(ctx context.Context) string {
	sessionID, _ := ctx.Value(SessionIDContextKey).(string)
	return sessionID
}

// TokenResolver is a function that resolves a sessionID to a token
type TokenResolver func(sessionID string) (string, error)

// AuthenticationProvider handles authentication for MCP requests
type AuthenticationProvider interface {
	ValidateAuth(ctx context.Context) error

	// GetAuthenticatedWorkspaceClient returns an authenticated Workspace client
	GetAuthenticatedWorkspaceClient(ctx context.Context) (*model.Client4, error)
}

// UserIdentityProvider can supply the authenticated Workspace user for the current context.
// Implementations may use cached validation results to avoid additional network calls.
type UserIdentityProvider interface {
	AuthenticationProvider

	// GetAuthenticatedUser returns the authenticated Workspace user for the current context
	GetAuthenticatedUser(ctx context.Context) (*model.User, error)
}

// ClientAndUserProvider returns the authenticated client and user from a
// single validation. Callers needing both use it instead of calling
// GetAuthenticatedWorkspaceClient and GetAuthenticatedUser, which would each
// validate the session (one GET /users/me apiece).
type ClientAndUserProvider interface {
	GetAuthenticatedClientAndUser(ctx context.Context) (*model.Client4, *model.User, error)
}

// providerBase holds what every authentication provider needs: the Workspace
// server URL for API communication and a logger.
type providerBase struct {
	wsServerURL string
	logger      logger.Logger
}

// newProviderBase uses internalURL for API communication if provided,
// otherwise falls back to externalURL.
func newProviderBase(externalURL, internalURL string, logger logger.Logger) providerBase {
	wsServerURL := internalURL
	if wsServerURL == "" {
		wsServerURL = externalURL
	}
	return providerBase{
		wsServerURL: wsServerURL,
		logger:      logger,
	}
}

// validateAuth implements AuthenticationProvider.ValidateAuth for providers
// whose GetAuthenticatedWorkspaceClient performs all validation.
func validateAuth(ctx context.Context, p AuthenticationProvider) error {
	_, err := p.GetAuthenticatedWorkspaceClient(ctx)
	return err
}
