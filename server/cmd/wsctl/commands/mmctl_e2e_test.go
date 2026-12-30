//go:build e2e

package commands

import (
	"testing"

	"github.com/stretchr/testify/suite"
)

func TestWSCTLE2ESuite(t *testing.T) {
	suite.Run(t, new(WSCTLE2ETestSuite))
}
