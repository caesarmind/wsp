// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package conversations

import (
	"context"

	"github.com/workspace/workspace-plugin-agents/v2/bots"
	"github.com/workspace/workspace-plugin-agents/v2/llm"
)

// ProcessDMRequest runs processDMRequest for convID as a DM turn of bot
// whose requester is present.
func (c *Conversations) ProcessDMRequest(ctx context.Context, convID string, bot *bots.Bot, llmCtx *llm.Context) (*DMStreamResult, error) {
	return c.processDMRequest(ctx, convID, testDMTurnPolicy(c, bot), llmCtx, nil)
}

// AmbientChannelBurst is the number of posts an ambient channel may classify
// before its rate limit applies.
const AmbientChannelBurst = ambientChannelBurst
