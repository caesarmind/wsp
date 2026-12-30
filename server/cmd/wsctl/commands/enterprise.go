// See LICENSE.txt for license information.

//go:build enterprise

// This file is needed to ensure the enterprise code get complied
// when running tests. See https://workspace.atlassian.net/browse/WS-54929
// for more details.

package commands

import (
	// Enterprise Deps
	_ "github.com/elastic/go-elasticsearch/v8"
	_ "github.com/gorilla/handlers"
	_ "github.com/hako/durafmt"
	_ "github.com/hashicorp/memberlist"
	_ "github.com/workspace/gosaml2"
	_ "github.com/workspace/ldap"
	_ "github.com/workspace/workspace/server/v8/channels/utils/testutils"
	_ "github.com/workspace/workspace/server/v8/enterprise"
	_ "github.com/workspace/rsc/qr"
	_ "github.com/prometheus/client_golang/prometheus"
	_ "github.com/prometheus/client_golang/prometheus/collectors"
	_ "github.com/prometheus/client_golang/prometheus/promhttp"
	_ "github.com/tylerb/graceful"
)
