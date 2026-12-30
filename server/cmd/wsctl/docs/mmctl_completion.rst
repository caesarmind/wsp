.. _wsctl_completion:

wsctl completion
----------------

Generate the autocompletion script for the specified shell

Synopsis
~~~~~~~~


Generate the autocompletion script for wsctl for the specified shell.
See each sub-command's help for details on how to use the generated script.


Options
~~~~~~~

::

  -h, --help[=true|false]   help for completion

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
* `wsctl completion bash <wsctl_completion_bash.rst>`_ 	 - Generate the autocompletion script for bash
* `wsctl completion fish <wsctl_completion_fish.rst>`_ 	 - Generate the autocompletion script for fish
* `wsctl completion powershell <wsctl_completion_powershell.rst>`_ 	 - Generate the autocompletion script for powershell
* `wsctl completion zsh <wsctl_completion_zsh.rst>`_ 	 - Generate the autocompletion script for zsh

