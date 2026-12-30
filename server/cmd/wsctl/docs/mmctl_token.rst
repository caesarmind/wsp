.. _wsctl_token:

wsctl token
-----------

manage users' access tokens

Synopsis
~~~~~~~~


manage users' access tokens

Options
~~~~~~~

::

  -h, --help[=true|false]   help for token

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
* `wsctl token generate <wsctl_token_generate.rst>`_ 	 - Generate token for a user
* `wsctl token list <wsctl_token_list.rst>`_ 	 - List users tokens
* `wsctl token revoke <wsctl_token_revoke.rst>`_ 	 - Revoke tokens for a user
* `wsctl token rotate <wsctl_token_rotate.rst>`_ 	 - Rotate a personal access token

