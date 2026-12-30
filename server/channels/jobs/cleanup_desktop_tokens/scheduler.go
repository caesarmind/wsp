// See LICENSE.txt for license information.

package cleanup_desktop_tokens

import (
	"time"

	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/v8/channels/jobs"
)

const schedFreq = 1 * time.Hour

func MakeScheduler(jobServer *jobs.JobServer) *jobs.PeriodicScheduler {
	isEnabled := func(cfg *model.Config) bool {
		return true
	}
	return jobs.NewPeriodicScheduler(jobServer, model.JobTypeCleanupDesktopTokens, schedFreq, isEnabled)
}
