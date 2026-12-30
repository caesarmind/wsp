.. _wsctl_user_status:

wsctl user status
-----------------

Get a user's status

Synopsis
~~~~~~~~


Get a user's presence status: online, away, dnd or offline.

::

  wsctl user status [flags]

Examples
~~~~~~~~

::

    # You can get the status of the currently authenticated user
    $ wsctl user status

    # You can get the status of a specific user
    $ wsctl user status --user user@example.com

    # In local mode there is no authenticated user, so the --user flag is required
    $ wsctl --local user status --user user@example.com

Options
~~~~~~~

::

  -h, --help[=true|false]   help for status
      --user string         Optional. The user (specified by email, username or ID) whose status to get. Defaults to the currently authenticated user. Required in local mode.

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
* `wsctl user status set <wsctl_user_status_set.rst>`_ 	 - Set a user's status

