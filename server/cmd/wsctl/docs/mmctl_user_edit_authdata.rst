.. _wsctl_user_edit_authdata:

wsctl user edit authdata
------------------------

Edit user's authdata

Synopsis
~~~~~~~~


Edit a user's authentication data. Use empty string to clear authdata.

::

  wsctl user edit authdata [user] [new authdata] [flags]

Examples
~~~~~~~~

::

  user edit authdata user@example.com newid123

Options
~~~~~~~

::

  -h, --help[=true|false]   help for authdata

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

* `wsctl user edit <wsctl_user_edit.rst>`_ 	 - Edit user properties

