package sqlstore

import (
	"testing"

	"github.com/workspace/workspace/server/v8/channels/store/storetest"
)

func TestPluginStore(t *testing.T) {
	StoreTestWithSqlStore(t, storetest.TestPluginStore)
}
