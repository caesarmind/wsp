.. _wsctl_webhook:

wsctl webhook
-------------

Management of webhooks

Synopsis
~~~~~~~~


Management of webhooks

Options
~~~~~~~

::

  -h, --help[=true|false]   help for webhook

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
* `wsctl webhook create-incoming <wsctl_webhook_create-incoming.rst>`_ 	 - Create incoming webhook
* `wsctl webhook create-outgoing <wsctl_webhook_create-outgoing.rst>`_ 	 - Create outgoing webhook
* `wsctl webhook delete <wsctl_webhook_delete.rst>`_ 	 - Delete webhooks
* `wsctl webhook list <wsctl_webhook_list.rst>`_ 	 - List webhooks
* `wsctl webhook modify-incoming <wsctl_webhook_modify-incoming.rst>`_ 	 - Modify incoming webhook
* `wsctl webhook modify-outgoing <wsctl_webhook_modify-outgoing.rst>`_ 	 - Modify outgoing webhook
* `wsctl webhook show <wsctl_webhook_show.rst>`_ 	 - Show a webhook

