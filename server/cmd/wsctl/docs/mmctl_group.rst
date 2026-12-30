.. _wsctl_group:

wsctl group
-----------

Management of groups

Synopsis
~~~~~~~~


Management of groups

Options
~~~~~~~

::

  -h, --help[=true|false]   help for group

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
* `wsctl group channel <wsctl_group_channel.rst>`_ 	 - Management of channel groups
* `wsctl group list-ldap <wsctl_group_list-ldap.rst>`_ 	 - List LDAP groups
* `wsctl group team <wsctl_group_team.rst>`_ 	 - Management of team groups
* `wsctl group user <wsctl_group_user.rst>`_ 	 - Management of custom user groups

