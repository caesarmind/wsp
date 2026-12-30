// See LICENSE.txt for license information.

package model

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestIsValidPluginId(t *testing.T) {
	t.Parallel()

	testCases := map[string]bool{
		"":    false,
		"a":   false,
		"ab":  false,
		"abc": true,
		"abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij":  true,
		"abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij1": false,
		"../path":     false,
		"/etc/passwd": false,
		"com.workspace.plugin_with_features-0.9": true,
		"PLUGINS-THAT-YELL-ARE-OK-2":              true,
	}

	for id, valid := range testCases {
		t.Run(id, func(t *testing.T) {
			assert.Equal(t, valid, IsValidPluginId(id))
		})
	}
}

func TestIsReservedPluginID(t *testing.T) {
	t.Parallel()
	for _, id := range []string{"com.workspace.server", "COM.WORKSPACE.SERVER", "Com.Workspace.Server"} {
		assert.True(t, IsReservedPluginID(id), id)
		assert.True(t, IsValidPluginId(id), "reservation must not change ID syntax")
	}
	for _, id := range []string{"", "com.workspace.server-other", "com.workspace.server.plugin", "message-based-encryption", "com.workspace.kmd"} {
		assert.False(t, IsReservedPluginID(id), id)
	}
}
