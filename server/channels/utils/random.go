// See LICENSE.txt for license information.

package utils

import (
	"math/rand/v2"
)

type Range struct {
	Begin int
	End   int
}

func RandIntFromRange(r Range) int {
	if r.End-r.Begin <= 0 {
		return r.Begin
	}
	return rand.IntN((r.End-r.Begin)+1) + r.Begin
}
