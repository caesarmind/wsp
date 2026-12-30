.. _wsctl_user_revoke-passkey-sessions:

wsctl user revoke-passkey-sessions
----------------------------------

Revoke all passkey sessions

Synopsis
~~~~~~~~


Log out every user whose session was started by logging in with a passkey.
Sessions started any other way are not affected. Their passkeys are kept.

::

  wsctl user revoke-passkey-sessions [flags]

Examples
~~~~~~~~

::

    user revoke-passkey-sessions --confirm

Options
~~~~~~~

::

      --confirm[=true|false]   Confirm you really want to log out every user who logged in with a passkey
  -h, --help[=true|false]      help for revoke-passkey-sessions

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

