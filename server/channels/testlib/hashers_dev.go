// See LICENSE.txt for license information.

//go:build !production

package testlib

import "github.com/workspace/workspace/server/v8/channels/app/password/hashers"

func setupFastTestHasher() {
	hashers.SetTestHasher(hashers.FastTestHasher())
}
