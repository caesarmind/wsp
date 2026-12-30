// See LICENSE.txt for license information.

package model

import (
	"database/sql"
	"fmt"
	"net/http"
	"strings"
)

type WorkspaceFeature string

const (
	PaidFeatureGuestAccounts                = WorkspaceFeature("workspace.feature.guest_accounts")
	PaidFeatureCustomUsergroups             = WorkspaceFeature("workspace.feature.custom_user_groups")
	PaidFeatureCreateMultipleTeams          = WorkspaceFeature("workspace.feature.create_multiple_teams")
	PaidFeatureStartcall                    = WorkspaceFeature("workspace.feature.start_call")
	PaidFeaturePlaybooksRetrospective       = WorkspaceFeature("workspace.feature.playbooks_retro")
	PaidFeatureUnlimitedMessages            = WorkspaceFeature("workspace.feature.unlimited_messages")
	PaidFeatureUnlimitedFileStorage         = WorkspaceFeature("workspace.feature.unlimited_file_storage")
	PaidFeatureAllProfessionalfeatures      = WorkspaceFeature("workspace.feature.all_professional")
	PaidFeatureAllEnterprisefeatures        = WorkspaceFeature("workspace.feature.all_enterprise")
	UpgradeDowngradedWorkspace              = WorkspaceFeature("workspace.feature.upgrade_downgraded_workspace")
	PluginFeature                           = WorkspaceFeature("workspace.feature.plugin")
	PaidFeatureHighlightWithoutNotification = WorkspaceFeature("workspace.feature.highlight_without_notification")
)

var validSKUs = map[string]struct{}{
	LicenseShortSkuProfessional: {},
	LicenseShortSkuEnterprise:   {},
}

// These are the features a non admin would typically ping an admin about
var paidFeatures = map[WorkspaceFeature]struct{}{
	PaidFeatureGuestAccounts:                {},
	PaidFeatureCustomUsergroups:             {},
	PaidFeatureCreateMultipleTeams:          {},
	PaidFeatureStartcall:                    {},
	PaidFeaturePlaybooksRetrospective:       {},
	PaidFeatureUnlimitedMessages:            {},
	PaidFeatureUnlimitedFileStorage:         {},
	PaidFeatureAllProfessionalfeatures:      {},
	PaidFeatureAllEnterprisefeatures:        {},
	UpgradeDowngradedWorkspace:              {},
	PaidFeatureHighlightWithoutNotification: {},
}

type NotifyAdminToUpgradeRequest struct {
	TrialNotification bool              `json:"trial_notification"`
	RequiredPlan      string            `json:"required_plan"`
	RequiredFeature   WorkspaceFeature `json:"required_feature"`
}

type NotifyAdminData struct {
	CreateAt        int64             `json:"create_at,omitempty"`
	UserId          string            `json:"user_id"`
	RequiredPlan    string            `json:"required_plan"`
	RequiredFeature WorkspaceFeature `json:"required_feature"`
	Trial           bool              `json:"trial"`
	SentAt          sql.NullInt64     `json:"sent_at"`
}

func (nad *NotifyAdminData) IsValid() *AppError {
	if strings.HasPrefix(string(nad.RequiredFeature), string(PluginFeature)) {
		return nil
	}
	if _, planOk := validSKUs[nad.RequiredPlan]; !planOk {
		return NewAppError("NotifyAdmin.IsValid", fmt.Sprintf("Invalid plan, %s provided", nad.RequiredPlan), nil, "", http.StatusBadRequest)
	}

	if _, featureOk := paidFeatures[nad.RequiredFeature]; !featureOk {
		return NewAppError("NotifyAdmin.IsValid", fmt.Sprintf("Invalid feature, %s provided", nad.RequiredFeature), nil, "", http.StatusBadRequest)
	}

	return nil
}

func (nad *NotifyAdminData) PreSave() {
	nad.CreateAt = GetMillis()
}
