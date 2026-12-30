// See LICENSE.txt for license information.

package main

import (
	"os"

	_ "go.uber.org/mock/mockgen/model"

	"github.com/workspace/workspace/server/v8/cmd/wsctl/commands"
)

func main() {
	if err := commands.Run(os.Args[1:]); err != nil {
		os.Exit(1)
	}
}
