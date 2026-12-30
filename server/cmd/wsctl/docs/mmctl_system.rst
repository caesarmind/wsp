.. _wsctl_system:

wsctl system
------------

System management

Synopsis
~~~~~~~~


System management commands for interacting with the server state and configuration.

Options
~~~~~~~

::

  -h, --help[=true|false]   help for system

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
* `wsctl system clearbusy <wsctl_system_clearbusy.rst>`_ 	 - Clears the busy state
* `wsctl system getbusy <wsctl_system_getbusy.rst>`_ 	 - Get the current busy state
* `wsctl system nuke <wsctl_system_nuke.rst>`_ 	 - Destructive operations that permanently delete data
* `wsctl system setbusy <wsctl_system_setbusy.rst>`_ 	 - Set the busy state to true
* `wsctl system status <wsctl_system_status.rst>`_ 	 - Prints the status of the server
* `wsctl system supportpacket <wsctl_system_supportpacket.rst>`_ 	 - Download a Support Packet
* `wsctl system version <wsctl_system_version.rst>`_ 	 - Prints the remote server version

