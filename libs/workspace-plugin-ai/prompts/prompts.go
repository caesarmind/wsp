// Copyright (c) 2023-present Workspace, Inc. All Rights Reserved.

package prompts

import "embed"

//go:embed *.tmpl
var PromptsFolder embed.FS

//go:generate go run generate_prompt_vars.go
