.. _wsctl_license:

wsctl license
-------------

Licensing commands

Synopsis
~~~~~~~~


Licensing commands

Options
~~~~~~~

::

  -h, --help[=true|false]   help for license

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
* `wsctl license get <wsctl_license_get.rst>`_ 	 - Get the current license.
* `wsctl license remove <wsctl_license_remove.rst>`_ 	 - Remove the current license.
* `wsctl license upload <wsctl_license_upload.rst>`_ 	 - Upload a license.
* `wsctl license upload-string <wsctl_license_upload-string.rst>`_ 	 - Upload a license from a string.

