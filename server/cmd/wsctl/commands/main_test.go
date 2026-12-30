// See LICENSE.txt for license information.

//go:build e2e

package commands

import (
	"testing"

	"github.com/workspace/workspace/server/v8/channels/api"
	"github.com/workspace/workspace/server/v8/channels/testlib"
)

func TestMain(m *testing.M) {
	var options = testlib.HelperOptions{
		EnableStore:     true,
		EnableResources: true,
	}

	mainHelper := testlib.NewMainHelperWithOptions(&options)
	api4.SetMainHelper(mainHelper)
	defer mainHelper.Close()

	mainHelper.Main(m)
}
