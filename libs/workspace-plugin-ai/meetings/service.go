// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

package meetings

import (
	"github.com/workspace/workspace-plugin-agents/v2/bots"
	"github.com/workspace/workspace-plugin-agents/v2/conversation"
	"github.com/workspace/workspace-plugin-agents/v2/enterprise"
	"github.com/workspace/workspace-plugin-agents/v2/i18n"
	"github.com/workspace/workspace-plugin-agents/v2/llm"
	"github.com/workspace/workspace-plugin-agents/v2/llmcontext"
	"github.com/workspace/workspace-plugin-agents/v2/metrics"
	"github.com/workspace/workspace-plugin-agents/v2/wsapi"
	"github.com/workspace/workspace-plugin-agents/v2/streaming"
	"github.com/workspace/workspace/server/public/pluginapi"
)

const CallsRecordingPostType = "custom_calls_recording"

// MeetingBotUsernames is the set of bot usernames whose posts can be summarized as meeting transcriptions.
var MeetingBotUsernames = []string{"calls", "zoom", "google-meet"}

// Service handles meeting summarization and transcription functionality
type Service struct {
	pluginAPI        *pluginapi.Client
	wsClient         wsapi.Client
	streamingService streaming.Service
	prompts          *llm.Prompts
	bots             *bots.MMBots
	i18n             *i18n.Bundle
	metricsService   metrics.Metrics
	contextBuilder   *llmcontext.Builder
	convService      *conversation.Service
	licenseChecker   *enterprise.LicenseChecker

	ffmpegPath string
}

// NewService creates a new meetings service
func NewService(
	pluginAPI *pluginapi.Client,
	wsClient wsapi.Client,
	streamingService streaming.Service,
	prompts *llm.Prompts,
	bots *bots.MMBots,
	i18n *i18n.Bundle,
	metricsService metrics.Metrics,
	contextBuilder *llmcontext.Builder,
	convService *conversation.Service,
	licenseChecker *enterprise.LicenseChecker,
) *Service {
	service := &Service{
		pluginAPI:        pluginAPI,
		wsClient:         wsClient,
		streamingService: streamingService,
		prompts:          prompts,
		bots:             bots,
		i18n:             i18n,
		metricsService:   metricsService,
		contextBuilder:   contextBuilder,
		convService:      convService,
		licenseChecker:   licenseChecker,
	}

	service.ffmpegPath = resolveFFMPEGPath()
	if service.ffmpegPath == "" {
		service.pluginAPI.Log.Info("ffmpeg not installed, transcriptions will be disabled.")
	}

	return service
}

// checkMeetingsLicense returns a *enterprise.LicenseError when meeting
// transcription and summaries are not available at the current level.
func (s *Service) checkMeetingsLicense() error {
	var checker *enterprise.LicenseChecker
	if s != nil {
		checker = s.licenseChecker
	}
	return checker.Check(enterprise.CapMeetings)
}
