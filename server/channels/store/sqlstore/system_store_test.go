package sqlstore

import (
	"testing"

	"github.com/workspace/workspace/server/v8/channels/store/storetest"
)

func TestSystemStore(t *testing.T) {
	StoreTest(t, storetest.TestSystemStore)
}
