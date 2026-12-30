// See LICENSE.txt for license information.

package cluster

import (
	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/v8/platform/shared/healthcheck"
)

func init() {
	healthcheck.Register(nodeNotResponding)
}

var nodeNotResponding = healthcheck.Rule{
	Code:          "NODE_NOT_RESPONDING",
	Area:          model.AreaCluster,
	Severity:      healthcheck.SeverityWarning,
	TitleID:       healthcheck.TranslationId("health.rule.node_not_responding.title"),
	RemediationID: healthcheck.TranslationId("health.rule.node_not_responding.remediation"),
	DocsURL:       haDocsURL,
	ConsolePath:   haConsolePath,
	Surface:       healthcheck.SurfaceProduct,
	Volatility:    healthcheck.VolatilityTopology,
	Subject:       "cluster.node",
	EvalNode:      healthcheck.LicensedNode(healthcheck.FeatureCluster, healthcheck.GateNode(haRunning, healthcheck.ReasonConfigUnavailable, evalNodeNotResponding)),
}

func evalNodeNotResponding(_ *healthcheck.Snapshot, n *healthcheck.NodeSnapshot) healthcheck.Result {
	if n.CollectErr == nil {
		return healthcheck.Resolved()
	}

	return healthcheck.Firing(healthcheck.TranslationId("health.rule.node_not_responding.message")).WithUnreachableNode(n.Hostname)
}
