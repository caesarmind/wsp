// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package conversations

import (
	"context"
	"slices"

	"github.com/workspace/workspace-plugin-agents/v2/bots"

	"github.com/workspace/workspace-plugin-agents/v2/conversation"
	"github.com/workspace/workspace-plugin-agents/v2/llm"
	"github.com/workspace/workspace-plugin-agents/v2/wstools"
	"github.com/workspace/workspace-plugin-agents/v2/store"
	"github.com/workspace/workspace/server/public/model"
)

const maxResponseAttachments = llm.MaxPostAttachments

// decorateStreamWithCreatedFiles emits EventTypeFiles immediately before End
// so the streaming layer can merge IDs into post.FileIds. Over-collection is
// safe: UpdatePost only attaches still-unattached files. bot may be nil; then
// only tool-created files attach.
func (c *Conversations) decorateStreamWithCreatedFiles(ctx context.Context, bot *bots.Bot, stream *llm.TextStreamResult, post *model.Post, extraFileIDs []string, sandboxContext *llm.Context, createdFileContexts ...*llm.Context) *llm.TextStreamResult {
	if stream == nil {
		return nil
	}
	output := make(chan llm.TextStreamEvent)
	go func() {
		defer close(output)
		for event := range stream.Stream {
			if event.Type == llm.EventTypeEnd {
				c.attachSandboxOutputFiles(ctx, bot, sandboxContext)
				if ids := c.collectAttachableFileIDs(post, extraFileIDs, createdFileContexts); len(ids) > 0 {
					output <- llm.TextStreamEvent{Type: llm.EventTypeFiles, Value: ids}
				}
			}
			output <- event
		}
	}()
	return &llm.TextStreamResult{Stream: output}
}

func (c *Conversations) attachSandboxOutputFiles(ctx context.Context, bot *bots.Bot, llmCtx *llm.Context) {
	if llmCtx == nil || !bot.CanAttachSandboxFiles() {
		return
	}
	downloader := bot.ProviderServices().FileDownloader
	wstools.AttachSandboxOutputFiles(ctx, c.wsClient, downloader, llmCtx)
}

func (c *Conversations) collectAttachableFileIDs(post *model.Post, extraFileIDs []string, contexts []*llm.Context) []string {
	seen := make(map[string]bool, len(post.FileIds))
	for _, id := range post.FileIds {
		seen[id] = true
	}
	var candidates []string
	appendID := func(id string) {
		if id == "" || seen[id] {
			return
		}
		seen[id] = true
		candidates = append(candidates, id)
	}
	for _, llmCtx := range contexts {
		if llmCtx == nil {
			continue
		}
		for _, f := range wstools.ConsumeCreatedFiles(llmCtx) {
			appendID(f.ID)
		}
	}
	for _, id := range extraFileIDs {
		appendID(id)
	}
	if room := max(maxResponseAttachments-len(post.FileIds), 0); len(candidates) > room {
		if c.wsClient != nil {
			c.wsClient.LogWarn("Truncating created files beyond the response attachment cap",
				"post_id", post.Id, "dropped", len(candidates)-room, "cap", maxResponseAttachments)
		}
		candidates = candidates[:room]
	}
	return candidates
}

// collectCreatedFileIDsFromTurns returns file IDs from successful CreateFile
// tool results persisted in the turns of the agent run that produced postID.
// Used on cross-request resumes where the in-memory registry is gone.
func (c *Conversations) collectCreatedFileIDsFromTurns(convID, postID string) []string {
	if c.convService == nil {
		return nil
	}
	turns, err := c.convService.GetTurns(convID)
	if err != nil {
		if c.wsClient != nil {
			c.wsClient.LogError("Failed to get turns for created-file recovery", "error", err, "conversation_id", convID)
		}
		return nil
	}
	return createdFileIDsFromTurnWindow(turns, postID)
}

// createdFileIDsFromTurnWindow scans the turns of the agent run that produced
// postID for built-in CreateFile tool_use blocks and their successful
// results, returning the parsed file IDs in order of appearance. The window is
// every turn after the nearest preceding user turn; unlike
// conversation.Service.GetInitiatingUserTurn it stops at synthetic wake turns,
// so a wake post does not collect files of the run it resumed. When no
// assistant turn matches postID it falls back to scanning from the last user
// turn onward, which at worst over-collects within the newest run.
func createdFileIDsFromTurnWindow(turns []store.Turn, postID string) []string {
	anchorSeq, anchorFound := 0, false
	for i := range turns {
		if turns[i].Role == "assistant" && turns[i].PostID != nil && *turns[i].PostID == postID {
			anchorSeq, anchorFound = turns[i].Sequence, true
			break
		}
	}
	// Exclusive lower bound of the scan: the initiating user turn's sequence.
	// When no user turn qualifies, the whole conversation is scanned.
	windowStart, windowFound := 0, false
	for _, turn := range slices.Backward(turns) {
		if turn.Role != "user" {
			continue
		}
		if anchorFound && turn.Sequence >= anchorSeq {
			continue
		}
		windowStart, windowFound = turn.Sequence, true
		break
	}

	createFileUses := make(map[string]bool)
	seen := make(map[string]bool)
	var ids []string
	for i := range turns {
		if windowFound && turns[i].Sequence <= windowStart {
			continue
		}
		if turns[i].Role != "assistant" && turns[i].Role != "tool_result" {
			continue
		}
		blocks, err := conversation.UnmarshalBlocks(turns[i].Content)
		if err != nil {
			continue
		}
		for _, b := range blocks {
			switch b.Type {
			case conversation.BlockTypeToolUse:
				// Empty ServerOrigin excludes MCP tools that share the name.
				if turns[i].Role == "assistant" && b.Name == wstools.CreateFileToolName && b.ServerOrigin == "" && b.ID != "" {
					createFileUses[b.ID] = true
				}
			case conversation.BlockTypeToolResult:
				if !createFileUses[b.ToolUseID] {
					continue
				}
				if b.Status != conversation.StatusSuccess && b.Status != conversation.StatusAutoApproved {
					continue
				}
				if result, ok := wstools.ParseCreateFileResult(b.Content); ok && !seen[result.FileID] {
					seen[result.FileID] = true
					ids = append(ids, result.FileID)
				}
			}
		}
	}
	return ids
}
