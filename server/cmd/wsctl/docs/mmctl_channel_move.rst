.. _wsctl_channel_move:

wsctl channel move
------------------

Moves channels to the specified team

Synopsis
~~~~~~~~


Moves the provided channels to the specified team.
Validates that all users in the channel belong to the target team. If some users are not members of the target team, the move fails and the missing users are listed; use --auto-add-users to add them to the target team automatically, or --force to remove them from the channel. Incoming/Outgoing webhooks are moved along with the channel.
Channels can be specified by [team]:[channel]. ie. myteam:mychannel or by channel ID.

::

  wsctl channel move [team] [channels] [flags]

Examples
~~~~~~~~

::

    channel move newteam oldteam:mychannel

Options
~~~~~~~

::

      --auto-add-users[=true|false]   Add users that are not members of the target team to it before moving the channel.
      --force[=true|false]            Remove users that are not members of target team before moving the channel.
  -h, --help[=true|false]             help for move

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

