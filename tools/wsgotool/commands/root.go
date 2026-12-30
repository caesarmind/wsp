package commands

import (
	"github.com/spf13/cobra"
)

type Command = cobra.Command

func Run(args []string) error {
	RootCmd.SetArgs(args)
	return RootCmd.Execute()
}

var RootCmd = &cobra.Command{
	Use:   "wsgotool",
	Short: "Workspace dev utils cli",
	Long:  `Workspace cli to help in the development process`,
}
