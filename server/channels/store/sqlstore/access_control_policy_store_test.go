// See LICENSE.txt for license information.

package sqlstore

import (
	"testing"

	"github.com/workspace/workspace/server/v8/channels/store/storetest"
)

func TestAccessControlPolicyStore(t *testing.T) {
	StoreTestWithSqlStore(t, storetest.TestAccessControlPolicyStore)
}
