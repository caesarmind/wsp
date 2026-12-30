// See License for license information.

//go:build integration

package testhelper

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestGetMMImage(t *testing.T) {
	t.Run("default when env not set", func(t *testing.T) {
		t.Setenv("WS_TEST_IMAGE", "")

		img := getMMImage()
		assert.Equal(t, defaultMMImage, img)
	})

	t.Run("custom image from env", func(t *testing.T) {
		t.Setenv("WS_TEST_IMAGE", "workspace/workspace-enterprise-edition:10.5")

		img := getMMImage()
		assert.Equal(t, "workspace/workspace-enterprise-edition:10.5", img)
	})

	t.Run("development image from env", func(t *testing.T) {
		t.Setenv("WS_TEST_IMAGE", "workspacedevelopment/workspace-enterprise-edition:master")

		img := getMMImage()
		assert.Equal(t, "workspacedevelopment/workspace-enterprise-edition:master", img)
	})
}
