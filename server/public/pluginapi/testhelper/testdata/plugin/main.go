// See LICENSE.txt for license information.

// Command plugin is an empty plugin that the testhelper package's own integration
// tests deploy.
package main

import "github.com/workspace/workspace/server/public/plugin"

type Plugin struct {
	plugin.WorkspacePlugin
}

func main() {
	plugin.ClientMain(&Plugin{})
}
