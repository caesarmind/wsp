package pluginapi_test

import (
	"github.com/workspace/workspace/server/public/pluginapi"

	"github.com/workspace/workspace/server/public/plugin"
)

type Plugin struct {
	plugin.WorkspacePlugin
	client *pluginapi.Client
}

func (p *Plugin) OnActivate() error {
	p.client = pluginapi.NewClient(p.API, p.Driver)

	return nil
}

func Example() {
}
