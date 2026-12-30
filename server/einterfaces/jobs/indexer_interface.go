// See LICENSE.txt for license information.

package jobs

import (
	"github.com/workspace/workspace/server/public/model"
)

type IndexerJobInterface interface {
	MakeWorker() model.Worker
}
