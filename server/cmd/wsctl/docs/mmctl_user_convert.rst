.. _wsctl_user_convert:

wsctl user convert
------------------

Convert users to bots, or a bot to a user

Synopsis
~~~~~~~~


Convert user accounts to bots or convert bots to user accounts.

::

  wsctl user convert (--bot [emails] [usernames] [userIds] | --user <username> --password PASSWORD [--email EMAIL]) [flags]

Examples
~~~~~~~~

::

    # you can convert a user to a bot providing its email, id or username
    $ wsctl user convert user@example.com --bot

    # or multiple users in one go
    $ wsctl user convert user@example.com anotherUser --bot

    # you can convert a bot to a user specifying the email and password that the user will have after conversion
    $ wsctl user convert botusername --email new.email@email.com --password password --user

Options
~~~~~~~

::

      --bot[=true|false]            If supplied, convert users to bots
      --email string                The email address for the converted user account. Required when the "bot" flag is set
      --firstname string            The first name for the converted user account. Required when the "bot" flag is set
  -h, --help[=true|false]           help for convert
      --lastname string             The last name for the converted user account. Required when the "bot" flag is set
      --locale string               The locale (ex: en, fr) for converted new user account. Required when the "bot" flag is set
      --nickname string             The nickname for the converted user account. Required when the "bot" flag is set
      --password string             The password for converted new user account. Required when "user" flag is set
      --system-admin[=true|false]   If supplied, the converted user will be a system administrator. Defaults to false. Required when the "bot" flag is set
      --user[=true|false]           If supplied, convert a bot to a user
      --username string             Username for the converted user account. Required when the "bot" flag is set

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

