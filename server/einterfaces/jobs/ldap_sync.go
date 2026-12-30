// See LICENSE.txt for license information.

package jobs

import (
	"github.com/workspace/workspace/server/public/model"
)

type LdapSyncInterface interface {
	MakeWorker() model.Worker
	MakeScheduler() Scheduler
}
