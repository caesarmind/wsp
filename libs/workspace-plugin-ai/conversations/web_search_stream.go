// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package conversations

import (
	"github.com/workspace/workspace-plugin-agents/v2/llm"
	"github.com/workspace/workspace-plugin-agents/v2/wstools"
)

// decorateStreamWithWebSearchAnnotations wraps stream output with URL citation
// annotations when ctx carries WebSearch results from the current request.
func decorateStreamWithWebSearchAnnotations(stream *llm.TextStreamResult, ctx *llm.Context) *llm.TextStreamResult {
	if webSearchData := wstools.ConsumeWebSearchContexts(ctx); len(webSearchData) > 0 {
		return wstools.DecorateStreamWithAnnotations(stream, webSearchData, nil)
	}
	return stream
}
