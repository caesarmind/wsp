// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package pluginmcp

import (
	"context"
	"regexp"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// bifrostToolNameRe is the regex Bifrost / the Anthropic API apply to every
// tool's `custom.name`. Names that fail it cause an instant "bifrost error"
// before any LLM call is made.
var bifrostToolNameRe = regexp.MustCompile(`^[a-zA-Z0-9_-]{1,128}$`)

func TestGetUserID_RoundTrip(t *testing.T) {
	ctx := withUserID(context.Background(), "user123")
	require.Equal(t, "user123", GetUserID(ctx))
}

func TestGetUserID_Missing(t *testing.T) {
	require.Empty(t, GetUserID(context.Background()))
}

func TestGetUserID_EmptyValue(t *testing.T) {
	ctx := withUserID(context.Background(), "")
	require.Empty(t, GetUserID(ctx))
}

func TestSanitizeForToolName(t *testing.T) {
	cases := []struct {
		name string
		in   string
		want string
	}{
		{"empty", "", ""},
		{"dotted_plugin_id_replaced", "com.workspace.plugin-foo", "com_workspace_plugin-foo"},
		{"hyphenated_plugin_id_noop", "workspace-ai", "workspace-ai"},
		{"simple_plugin_id_noop", "playbooks", "playbooks"},
		{"alphanumerics_underscores_noop", "ABC_123", "ABC_123"},
		{"space_replaced", "a b", "a_b"},
		{"slash_replaced", "x/y/z", "x_y_z"},
		{"colon_replaced", "com:workspace", "com_workspace"},
		{"at_sign_replaced", "com@plugin", "com_plugin"},
		{"mixed_invalid_runes", "com workspace/@evil", "com_workspace__evil"},
		{"non_ascii_replaced", "café", "caf_"},
		{"bifrost_regex_compliance", "com.workspace.plugin-mcp-demo", "com_workspace_plugin-mcp-demo"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			got := sanitizeForToolName(tc.in)
			require.Equal(t, tc.want, got)
			assert.Equal(t, got, sanitizeForToolName(got), "sanitize should be idempotent")
		})
	}
}

// TestSanitizedPrefixIsBifrostCompliant ensures sanitized prefixes plus a
// realistic suffix satisfy Bifrost's tool-name regex.
func TestSanitizedPrefixIsBifrostCompliant(t *testing.T) {
	pluginIDs := []string{
		"com.workspace.plugin-foo",
		"com.workspace.plugin-mcp-demo",
		"workspace-ai",
		"playbooks",
		"ABC_123",
		"com workspace/@evil",
	}
	suffixes := []string{"echo", "add_two_numbers", "get_user_display_name"}
	for _, pid := range pluginIDs {
		for _, suffix := range suffixes {
			fullName := sanitizeForToolName(pid) + "__" + suffix
			assert.Regexp(t, bifrostToolNameRe, fullName,
				"prefix for %q must produce a Bifrost-compliant tool name (got %q)", pid, fullName)
		}
	}
}
