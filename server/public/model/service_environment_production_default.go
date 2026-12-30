// See LICENSE.txt for license information.

//go:build production

package model

func getDefaultServiceEnvironment() string {
	return ServiceEnvironmentProduction
}
