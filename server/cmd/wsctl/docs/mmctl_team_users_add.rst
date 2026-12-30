.. _wsctl_team_users_add:

wsctl team users add
--------------------

Add users to team

Synopsis
~~~~~~~~


Add some users to team

::

  wsctl team users add [team] [users] [flags]

Examples
~~~~~~~~

::

    team users add myteam user@example.com username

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

* `wsctl team users <wsctl_team_users.rst>`_ 	 - Management of team users

