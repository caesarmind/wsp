.. _wsctl_system_nuke_users:

wsctl system nuke users
-----------------------

Delete all users and all posts. Local command only.

Synopsis
~~~~~~~~


Permanently delete all users and all related information including posts. This command can only be run in local mode.

::

  wsctl system nuke users [flags]

Examples
~~~~~~~~

::

    system nuke users

Options
~~~~~~~

::

      --confirm[=true|false]   Confirm you really want to permanently delete all users, posts, and related data, and that a DB backup has been performed
  -h, --help[=true|false]      help for users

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

* `wsctl system nuke <wsctl_system_nuke.rst>`_ 	 - Destructive operations that permanently delete data

