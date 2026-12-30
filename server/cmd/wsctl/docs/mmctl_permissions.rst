.. _wsctl_permissions:

wsctl permissions
-----------------

Management of permissions

Synopsis
~~~~~~~~


Management of permissions

Options
~~~~~~~

::

  -h, --help[=true|false]   help for permissions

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

* `wsctl <wsctl.rst>`_ 	 - Remote client for the Open Source, self-hosted Slack-alternative
* `wsctl permissions add <wsctl_permissions_add.rst>`_ 	 - Add permissions to a role (EE Only)
* `wsctl permissions remove <wsctl_permissions_remove.rst>`_ 	 - Remove permissions from a role (EE Only)
* `wsctl permissions reset <wsctl_permissions_reset.rst>`_ 	 - Reset default permissions for role (EE Only)
* `wsctl permissions role <wsctl_permissions_role.rst>`_ 	 - Management of roles

