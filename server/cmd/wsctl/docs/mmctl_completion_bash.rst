.. _wsctl_completion_bash:

wsctl completion bash
---------------------

Generate the autocompletion script for bash

Synopsis
~~~~~~~~


Generate the autocompletion script for the bash shell.

This script depends on the 'bash-completion' package.
If it is not installed already, you can install it via your OS's package manager.

To load completions in your current shell session:

	source <(wsctl completion bash)

To load completions for every new session, execute once:

#### Linux:

	wsctl completion bash > /etc/bash_completion.d/wsctl

#### macOS:

	wsctl completion bash > $(brew --prefix)/etc/bash_completion.d/wsctl

You will need to start a new shell for this setup to take effect.


::

  wsctl completion bash

Options
~~~~~~~

::

  -h, --help[=true|false]              help for bash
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

