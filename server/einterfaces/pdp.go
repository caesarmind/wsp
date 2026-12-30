// See LICENSE.txt for license information.

package einterfaces

import (
	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/public/shared/request"
)

// PolicyDecisionPointInterface is the service that evaluates access requests
// using the OpenID Auth API spec. It determines whether a subject can perform
// an action on a resource based on the resource policy.
type PolicyDecisionPointInterface interface {
	AccessEvaluation(rctx request.CTX, accessRequest model.AccessRequest) (model.AccessDecision, *model.AppError)
	ActionHasPermissionPolicy(rctx request.CTX, action string) (bool, *model.AppError)
	ResourcePolicyGovernsAction(rctx request.CTX, resourceID string, action string) (bool, *model.AppError)
}
