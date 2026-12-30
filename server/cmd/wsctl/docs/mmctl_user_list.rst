.. _wsctl_user_list:

wsctl user list
---------------

List users

Synopsis
~~~~~~~~


List all users

::

  wsctl user list [flags]

Examples
~~~~~~~~

::

    user list

Options
~~~~~~~

::

      --active[=true|false]     If supplied, only users which are active will be fetched
      --all[=true|false]        Fetch all users. --page flag will be ignored if provided
  -h, --help[=true|false]       help for list
      --inactive[=true|false]   If supplied, only users which are inactive will be fetched
      --page int                Page number to fetch for the list of users
      --per-page int            Number of users to be fetched (default 200)
      --role string             If supplied, only users with the given role will be fetched
      --team string             If supplied, only users belonging to this team will be listed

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

* `wsctl user <wsctl_user.rst>`_ 	 - Management of users

