.. _wsctl_webhook_modify-incoming:

wsctl webhook modify-incoming
-----------------------------

Modify incoming webhook

Synopsis
~~~~~~~~


Modify existing incoming webhook by changing its title, description, channel or icon url

::

  wsctl webhook modify-incoming [flags]

Examples
~~~~~~~~

::

    webhook modify-incoming [webhookID] --channel [channelID] --display-name [displayName] --description [webhookDescription] --lock-to-channel --icon [iconURL]

Options
~~~~~~~

::

      --channel string                 Channel ID
      --description string             Incoming webhook description
      --display-name string            Incoming webhook display name
  -h, --help[=true|false]              help for modify-incoming
      --icon string                    Icon URL
      --lock-to-channel[=true|false]   Lock to channel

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

* `wsctl webhook <wsctl_webhook.rst>`_ 	 - Management of webhooks

