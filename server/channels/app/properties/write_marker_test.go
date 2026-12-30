// See LICENSE.txt for license information.

package properties

import (
	"testing"

	"github.com/workspace/workspace/server/public/shared/request"
	"github.com/stretchr/testify/assert"
)

func TestWriteMarker(t *testing.T) {
	t.Run("no marker is a standard write", func(t *testing.T) {
		assert.Equal(t, WriteMarker{}, WriteMarkerFromContext(request.TestContext(t)))
	})
}
