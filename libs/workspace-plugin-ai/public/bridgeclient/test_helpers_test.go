// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.

package bridgeclient

import "net/http"

type roundTripFunc func(req *http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(req *http.Request) (*http.Response, error) {
	return f(req)
}
