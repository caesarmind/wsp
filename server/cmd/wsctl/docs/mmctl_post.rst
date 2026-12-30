.. _wsctl_post:

wsctl post
----------

Management of posts

Synopsis
~~~~~~~~


Management of posts

Options
~~~~~~~

::

  -h, --help[=true|false]   help for post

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
* `wsctl post create <wsctl_post_create.rst>`_ 	 - Create a post
* `wsctl post delete <wsctl_post_delete.rst>`_ 	 - Mark posts as deleted or permanently delete posts with the --permanent flag
* `wsctl post list <wsctl_post_list.rst>`_ 	 - List posts for a channel
* `wsctl post reveal <wsctl_post_reveal.rst>`_ 	 - Reveal a post

