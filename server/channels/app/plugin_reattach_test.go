// See LICENSE.txt for license information.

package app

import (
	"net/http"
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/workspace/workspace/server/public/model"
)

func TestReattachReservedPlugin(t *testing.T) {
	// No server/environment is available: reservation must precede lifecycle access,
	// including the detach of an existing instance.
	ch := &Channels{}
	err := ch.ReattachPlugin(&model.Manifest{Id: "Com.Workspace.Server"}, nil)
	var appErr *model.AppError
	require.ErrorAs(t, err, &appErr)
	require.Equal(t, "app.plugin.reserved_id.app_error", appErr.Id)
	require.Equal(t, http.StatusBadRequest, appErr.StatusCode)
}
