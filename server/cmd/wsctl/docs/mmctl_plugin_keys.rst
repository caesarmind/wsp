.. _wsctl_plugin_keys:

wsctl plugin keys
-----------------

List plugin signature public keys

Synopsis
~~~~~~~~


List the names of the public keys used to verify plugin signatures on your Workspace server. Only available in local mode.

::

  wsctl plugin keys [flags]

Examples
~~~~~~~~

::

    plugin keys --local
    plugin keys --verbose --local

Options
~~~~~~~

::

  -h, --help[=true|false]      help for keys
      --verbose[=true|false]   Also print the contents of each public key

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

* `wsctl plugin <wsctl_plugin.rst>`_ 	 - Management of plugins
* `wsctl plugin keys add <wsctl_plugin_keys_add.rst>`_ 	 - Add plugin signature public keys
* `wsctl plugin keys delete <wsctl_plugin_keys_delete.rst>`_ 	 - Delete plugin signature public keys

