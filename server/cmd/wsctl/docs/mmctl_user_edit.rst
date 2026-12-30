.. _wsctl_user_edit:

wsctl user edit
---------------

Edit user properties

Synopsis
~~~~~~~~


Edit user properties like username, email, or authdata.

Options
~~~~~~~

::

  -h, --help[=true|false]   help for edit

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
* `wsctl user edit authdata <wsctl_user_edit_authdata.rst>`_ 	 - Edit user's authdata
* `wsctl user edit email <wsctl_user_edit_email.rst>`_ 	 - Edit user's email
* `wsctl user edit username <wsctl_user_edit_username.rst>`_ 	 - Edit user's username

