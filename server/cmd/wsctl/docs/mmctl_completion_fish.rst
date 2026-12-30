.. _wsctl_completion_fish:

wsctl completion fish
---------------------

Generate the autocompletion script for fish

Synopsis
~~~~~~~~


Generate the autocompletion script for the fish shell.

To load completions in your current shell session:

	wsctl completion fish | source

To load completions for every new session, execute once:

	wsctl completion fish > ~/.config/fish/completions/wsctl.fish

You will need to start a new shell for this setup to take effect.


::

  wsctl completion fish [flags]

Options
~~~~~~~

::

  -h, --help[=true|false]              help for fish
      --no-descriptions[=true|false]   disable completion descriptions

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

* `wsctl completion <wsctl_completion.rst>`_ 	 - Generate the autocompletion script for the specified shell

