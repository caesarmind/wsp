.. _wsctl_completion_zsh:

wsctl completion zsh
--------------------

Generate the autocompletion script for zsh

Synopsis
~~~~~~~~


Generate the autocompletion script for the zsh shell.

If shell completion is not already enabled in your environment you will need
to enable it.  You can execute the following once:

	echo "autoload -U compinit; compinit" >> ~/.zshrc

To load completions in your current shell session:

	source <(wsctl completion zsh)

To load completions for every new session, execute once:

#### Linux:

	wsctl completion zsh > "${fpath[1]}/_wsctl"

#### macOS:

	wsctl completion zsh > $(brew --prefix)/share/zsh/site-functions/_wsctl

You will need to start a new shell for this setup to take effect.


::

  wsctl completion zsh [flags]

Options
~~~~~~~

::

  -h, --help[=true|false]              help for zsh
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

