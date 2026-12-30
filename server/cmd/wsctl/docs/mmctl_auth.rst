.. _wsctl_auth:

wsctl auth
----------

Manages the credentials of the remote Workspace instances

Synopsis
~~~~~~~~


Manages the credentials of the remote Workspace instances

Options
~~~~~~~

::

  -h, --help[=true|false]   help for auth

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
* `wsctl auth clean <wsctl_auth_clean.rst>`_ 	 - Clean all credentials
* `wsctl auth current <wsctl_auth_current.rst>`_ 	 - Show current user credentials
* `wsctl auth delete <wsctl_auth_delete.rst>`_ 	 - Delete an credentials
* `wsctl auth list <wsctl_auth_list.rst>`_ 	 - Lists the credentials
* `wsctl auth login <wsctl_auth_login.rst>`_ 	 - Login into an instance
* `wsctl auth renew <wsctl_auth_renew.rst>`_ 	 - Renews a set of credentials
* `wsctl auth set <wsctl_auth_set.rst>`_ 	 - Set the credentials to use

