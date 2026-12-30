//go:build unit

package commands

import (
	"testing"

	"github.com/stretchr/testify/suite"
)

func TestWSCTLUnitSuite(t *testing.T) {
	suite.Run(t, new(WSCTLUnitTestSuite))
}
