// See LICENSE.txt for license information.

package einterfaces

import (
	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/public/shared/request"
)

type MessageExportInterface interface {
	StartSynchronizeJob(rctx request.CTX, exportFromTimestamp int64) (*model.Job, *model.AppError)
}
