.. _wsctl_permissions_add:

wsctl permissions add
---------------------

Add permissions to a role (EE Only)

Synopsis
~~~~~~~~


Add one or more permissions to an existing role (Only works in Enterprise Edition).

::

  wsctl permissions add <role> <permission...> [flags]

Examples
~~~~~~~~

::

    permissions add system_user list_open_teams
    permissions add system_manager sysconsole_read_user_management_channels

Options
~~~~~~~

::

  -h, --help[=true|false]   help for add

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

* `wsctl permissions <wsctl_permissions.rst>`_ 	 - Management of permissions

