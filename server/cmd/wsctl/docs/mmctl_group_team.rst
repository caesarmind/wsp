.. _wsctl_group_team:

wsctl group team
----------------

Management of team groups

Synopsis
~~~~~~~~


Management of team groups

Options
~~~~~~~

::

  -h, --help[=true|false]   help for team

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

* `wsctl group <wsctl_group.rst>`_ 	 - Management of groups
* `wsctl group team disable <wsctl_group_team_disable.rst>`_ 	 - Disables group constrains in the specified team
* `wsctl group team enable <wsctl_group_team_enable.rst>`_ 	 - Enables group constrains in the specified team
* `wsctl group team list <wsctl_group_team_list.rst>`_ 	 - List team groups
* `wsctl group team status <wsctl_group_team_status.rst>`_ 	 - Show's the group constrain status for the specified team

