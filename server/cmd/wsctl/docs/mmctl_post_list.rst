.. _wsctl_post_list:

wsctl post list
---------------

List posts for a channel

Synopsis
~~~~~~~~


List posts for a channel

::

  wsctl post list [flags]

Examples
~~~~~~~~

::

    post list myteam:mychannel
    post list myteam:mychannel --number 20

Options
~~~~~~~

::

  -f, --follow[=true|false]     Output appended data as new messages are posted to the channel
  -h, --help[=true|false]       help for list
  -n, --number int              Number of messages to list (default 20)
  -i, --show-ids[=true|false]   Show posts ids
  -s, --since string            List messages posted after a certain time (ISO 8601)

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

* `wsctl post <wsctl_post.rst>`_ 	 - Management of posts

