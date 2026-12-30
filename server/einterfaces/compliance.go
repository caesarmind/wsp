// See LICENSE.txt for license information.

package einterfaces

import (
	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/public/shared/request"
)

type ComplianceInterface interface {
	StartComplianceDailyJob()
	RunComplianceJob(rctx request.CTX, job *model.Compliance) *model.AppError
}
