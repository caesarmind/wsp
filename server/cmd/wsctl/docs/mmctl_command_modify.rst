.. _wsctl_command_modify:

wsctl command modify
--------------------

Modify a slash command

Synopsis
~~~~~~~~


Modify a slash command. Commands can be specified by command ID.

::

  wsctl command modify [commandID] [flags]

Examples
~~~~~~~~

::

    command modify commandID --title MyModifiedCommand --description "My Modified Command Description" --trigger-word mycommand --url http://localhost:8000/my-slash-handler --creator myusername --response-username my-bot-username --icon http://localhost:8000/my-slash-handler-bot-icon.png --autocomplete --post

Options
~~~~~~~

::

      --autocomplete[=true|false]   Show Command in autocomplete list
      --autocompleteDesc string     Short Command Description for autocomplete list
      --autocompleteHint string     Command Arguments displayed as help in autocomplete list
      --creator string              Command Creator's username, email or id (required)
      --description string          Command Description
  -h, --help[=true|false]           help for modify
      --icon string                 Command Icon URL
      --post[=true|false]           Use POST method for Callback URL
      --response-username string    Command Response Username
      --title string                Command Title
      --trigger-word string         Command Trigger Word (required)
      --url string                  Command Callback URL (required)

Options inherited from parent commands
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

::

      --config string                             path to the configuration file (default "$XDG_CONFIG_HOME/wsctl/config")
      --disable-pager[=true|false]                disables paged output
      --insecure-sha1-intermediate[=true|false]   allows to use insecure TLS protocols, such as SHA-1
      --insecure-tls-version[=true|false]         allows to use TLS versions 1.0 and 1.1
      --json[=true|false]                         the output format will be in json format
      --local[=true|false]                        allows communicating with the server through a unix socket
      --quiet[=true|false]                        prevent wsctl to generate output for the commands
      --strict[=true|false]                       will only run commands if the wsctl version matches the server one
      --suppress-warnings[=true|false]            disables printing warning messages

SEE ALSO
~~~~~~~~

* `wsctl command <wsctl_command.rst>`_ 	 - Management of slash commands

