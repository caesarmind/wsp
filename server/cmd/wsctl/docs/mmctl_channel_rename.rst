.. _wsctl_channel_rename:

wsctl channel rename
--------------------

Rename channel

Synopsis
~~~~~~~~


Rename an existing channel.

::

  wsctl channel rename [channel] [flags]

Examples
~~~~~~~~

::

    channel rename myteam:oldchannel --name 'new-channel' --display-name 'New Display Name'
    channel rename myteam:oldchannel --name 'new-channel'
    channel rename myteam:oldchannel --display-name 'New Display Name'

Options
~~~~~~~

::

      --display-name string   Channel Display Name
  -h, --help[=true|false]     help for rename
      --name string           Channel Name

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

* `wsctl channel <wsctl_channel.rst>`_ 	 - Management of channels

