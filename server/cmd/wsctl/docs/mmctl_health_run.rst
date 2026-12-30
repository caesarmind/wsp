.. _wsctl_health_run:

wsctl health run
----------------

Run the health check now and report its findings

Synopsis
~~~~~~~~


Run the health check now, wait for it to finish, then report its findings as health check does. If a run is already pending or in progress, wait for that one instead of starting another.

::

  wsctl health run [flags]

Examples
~~~~~~~~

::

    health run
    health run --include-resolved --include-muted

Options
~~~~~~~

::

  -h, --help[=true|false]               help for run
      --include-muted[=true|false]      Include muted findings
      --include-resolved[=true|false]   Include resolved findings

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

* `wsctl health <wsctl_health.rst>`_ 	 - Inspect workspace health findings

