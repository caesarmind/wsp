// See LICENSE.txt for license information.

//go:build !linux && !darwin

package platform

import "github.com/workspace/workspace/server/public/model"

// The host OS details are only collected on Linux and macOS; elsewhere they are left out of the packet.

func getOSRelease() (*model.SupportPacketOSRelease, error) {
	return nil, nil
}

func getKernelRelease() (*string, error) {
	return nil, nil
}

func getRunningInContainer(string) (*bool, error) {
	return nil, nil
}
