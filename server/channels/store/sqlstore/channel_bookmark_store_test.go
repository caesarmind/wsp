package sqlstore

import (
	"testing"

	"github.com/workspace/workspace/server/v8/channels/store/storetest"
)

func TestChannelBookmarkStore(t *testing.T) {
	StoreTestWithSqlStore(t, storetest.TestChannelBookmarkStore)
}
