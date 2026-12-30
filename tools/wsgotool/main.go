package main

import (
	"os"

	"github.com/workspace/workspace/tools/wsgotool/commands"
)

func main() {
	if err := commands.Run(os.Args[1:]); err != nil {
		os.Exit(1)
	}
}
