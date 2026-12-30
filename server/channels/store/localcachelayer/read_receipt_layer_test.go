// See LICENSE.txt for license information.

package localcachelayer

import (
	"testing"

	"github.com/workspace/workspace/server/v8/channels/store/storetest"
)

func TestReadReceiptStore(t *testing.T) {
	StoreTestWithSqlStore(t, storetest.TestReadReceiptStore)
}
