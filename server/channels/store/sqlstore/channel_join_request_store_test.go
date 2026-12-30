// See LICENSE.txt for license information.

package sqlstore

import (
	"testing"

	"github.com/workspace/workspace/server/v8/channels/store/storetest"
)

func TestChannelJoinRequestStore(t *testing.T) {
	StoreTest(t, storetest.TestChannelJoinRequestStore)
}
