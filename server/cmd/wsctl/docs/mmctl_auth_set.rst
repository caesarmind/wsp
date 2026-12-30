.. _wsctl_auth_set:

wsctl auth set
--------------

Set the credentials to use

Synopsis
~~~~~~~~


Set an credentials to use in the following commands

::

  wsctl auth set [server name] [flags]

Examples
~~~~~~~~

::

    auth set local-server

Options
~~~~~~~

::

  -h, --help[=true|false]   help for set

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

* `wsctl auth <wsctl_auth.rst>`_ 	 - Manages the credentials of the remote Workspace instances

