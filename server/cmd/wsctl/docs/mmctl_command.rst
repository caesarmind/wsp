.. _wsctl_command:

wsctl command
-------------

Management of slash commands

Synopsis
~~~~~~~~


Management of slash commands

Options
~~~~~~~

::

  -h, --help[=true|false]   help for command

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

* `wsctl <wsctl.rst>`_ 	 - Remote client for the Open Source, self-hosted Slack-alternative
* `wsctl command archive <wsctl_command_archive.rst>`_ 	 - Archive a slash command
* `wsctl command create <wsctl_command_create.rst>`_ 	 - Create a custom slash command
* `wsctl command list <wsctl_command_list.rst>`_ 	 - List all commands on specified teams.
* `wsctl command modify <wsctl_command_modify.rst>`_ 	 - Modify a slash command
* `wsctl command move <wsctl_command_move.rst>`_ 	 - Move a slash command to a different team
* `wsctl command show <wsctl_command_show.rst>`_ 	 - Show a custom slash command

