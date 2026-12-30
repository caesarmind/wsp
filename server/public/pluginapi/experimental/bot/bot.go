// See License for license information.

package bot

import (
	"github.com/pkg/errors"

	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/public/pluginapi"
)

type Bot interface {
	Ensure(stored *model.Bot, iconPath string) error
	WorkspaceUserID() string
	String() string
}

type bot struct {
	botService       pluginapi.BotService
	workspaceUserID string
	displayName      string
}

func New(botService pluginapi.BotService) Bot {
	newBot := &bot{
		botService: botService,
	}
	return newBot
}

func (bot *bot) Ensure(stored *model.Bot, iconPath string) error {
	if bot.workspaceUserID != "" {
		// Already done
		return nil
	}

	botUserID, err := bot.botService.EnsureBot(stored, pluginapi.ProfileImagePath(iconPath))
	if err != nil {
		return errors.Wrap(err, "failed to ensure bot account")
	}
	bot.workspaceUserID = botUserID
	bot.displayName = stored.DisplayName
	return nil
}

func (bot *bot) WorkspaceUserID() string {
	return bot.workspaceUserID
}

func (bot *bot) String() string {
	return bot.displayName
}
