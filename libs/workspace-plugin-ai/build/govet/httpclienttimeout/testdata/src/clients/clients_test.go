// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.

package clients

import "net/http"

var testClient = &http.Client{Transport: http.DefaultTransport}
