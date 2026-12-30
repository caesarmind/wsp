.. _wsctl_system_nuke:

wsctl system nuke
-----------------

Destructive operations that permanently delete data

Synopsis
~~~~~~~~


Destructive operations that permanently and irreversibly delete server data. Use with extreme caution.

Options
~~~~~~~

::

  -h, --help[=true|false]   help for nuke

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

* `wsctl system <wsctl_system.rst>`_ 	 - System management
* `wsctl system nuke users <wsctl_system_nuke_users.rst>`_ 	 - Delete all users and all posts. Local command only.

