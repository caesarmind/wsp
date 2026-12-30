// See LICENSE.txt for license information.

package main

import (
	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/public/plugin"
)

type Plugin struct {
	plugin.WorkspacePlugin
	addrCh chan string
}

func (p *Plugin) MessageWillBePosted(_ *plugin.Context, _ *model.Post) (*model.Post, string) {
	return nil, <-p.addrCh
}

func (p *Plugin) WebSocketMessageHasBeenPosted(connID, userID string, req *model.WebSocketRequest) {
	p.addrCh <- req.Data[model.WebSocketRemoteAddr].(string)
}

func main() {
	plugin.ClientMain(&Plugin{
		addrCh: make(chan string, 1),
	})
}
